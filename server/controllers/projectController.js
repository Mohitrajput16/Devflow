
import Project from '../models/Project.js';
import asyncHandler from 'express-async-handler';
import mongoose from 'mongoose';

// Check whether the current user owns or belongs to a project
const projectAccessFilter = (userId) => ({
  $or: [
    { owner: userId },
    { members: userId },
  ],
});

// GET all projects accessible to the logged-in user
export const getProjects = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));

  const search = (req.query.search || '').trim();
  const { status, priority } = req.query;

  const filter = projectAccessFilter(req.user._id);

  if (search) {
    const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    filter.$and = [
      {
        $or: [
          { name: { $regex: escapedSearch, $options: 'i' } },
          { description: { $regex: escapedSearch, $options: 'i' } },
        ],
      },
    ];
  }

  if (status && status !== 'All') {
    filter.status = status;
  }

  if (priority && priority !== 'All') {
    filter.priority = priority;
  }

  const skip = (page - 1) * limit;

  const [projects, totalProjects] = await Promise.all([
    Project.find(filter)
      .populate('owner', 'name email')
      .populate('members', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    Project.countDocuments(filter),
  ]);

  res.status(200).json({
    projects,
    pagination: {
      totalProjects,
      totalPages: Math.ceil(totalProjects / limit),
      currentPage: page,
      limit,
    },
  });
});

// CREATE a project owned by the logged-in user
export const createProject = asyncHandler(async (req, res) => {
  const { name, description, status, priority, deadline } = req.body;

  if (!name || !name.trim()) {
    res.status(400);
    throw new Error('Project name is required');
  }

  const project = await Project.create({
    name: name.trim(),
    description,
    status,
    priority,
    deadline,
    owner: req.user._id,
    members: [],
  });

  res.status(201).json({
    message: 'Project created successfully',
    project,
  });
});

// GET one project if the user is its owner or member
export const getProjectById = asyncHandler(async (req, res) => {
  const project = await Project.findOne({
    _id: req.params.id,
    ...projectAccessFilter(req.user._id),
  })
    .populate('owner', 'name email')
    .populate('members', 'name email');

  if (!project) {
    res.status(404);
    throw new Error('Project not found or access denied');
  }

  res.status(200).json(project);
});

// UPDATE: only the project owner can edit
export const updateProject = asyncHandler(async (req, res) => {
  const { name, description, status, priority, deadline } = req.body;

  if (!name || !name.trim()) {
    res.status(400);
    throw new Error('Project name is required');
  }

  const project = await Project.findOneAndUpdate(
    {
      _id: req.params.id,
      owner: req.user._id,
    },
    {
      name: name.trim(),
      description,
      status,
      priority,
      deadline,
    },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!project) {
    res.status(404);
    throw new Error('Project not found or you are not the owner');
  }

  res.status(200).json({
    message: 'Project updated successfully',
    project,
  });
});

// DELETE: only the project owner can delete
export const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findOneAndDelete({
    _id: req.params.id,
    owner: req.user._id,
  });

  if (!project) {
    res.status(404);
    throw new Error('Project not found or you are not the owner');
  }

  res.status(200).json({
    message: 'Project deleted successfully',
    project,
  });
});

import Project from '../models/Project.js';
import asyncHandler from 'express-async-handler';


export const getProjects = asyncHandler(async (req, res) => {
  // 1. Read query parameters
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(
    100,
    Math.max(1, Number(req.query.limit) || 10)
  );

  const search = (req.query.search || '').trim();
  const status = req.query.status;
  const priority = req.query.priority;

  // 2. Build MongoDB filter
  const filter = {};

  // Search by project name or description
  if (search) {
    const escapedSearch = search.replace(
      /[.*+?^${}()|[\]\\]/g,
      '\\$&'
    );

    filter.$or = [
      { name: { $regex: escapedSearch, $options: 'i' } },
      { description: { $regex: escapedSearch, $options: 'i' } }
    ];
  }

  // Filter by status
  if (status && status !== 'All') {
    filter.status = status;
  }

  // Filter by priority
  if (priority && priority !== 'All') {
    filter.priority = priority;
  }

  // 3. Calculate pagination
  const skip = (page - 1) * limit;

  // 4. Fetch matching projects and count them
  const [projects, totalProjects] = await Promise.all([
    Project.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    Project.countDocuments(filter)
  ]);

  // 5. Send response
  res.status(200).json({
    projects,
    pagination: {
      totalProjects,
      totalPages: Math.ceil(totalProjects / limit),
      currentPage: page,
      limit
    }
  });
});


export const createProject = asyncHandler(async (req, res) => {
  const { name, description, status, priority, deadline } = req.body;

  if (!name || !name.trim()) {
    res.status(400);
    throw new Error('Project name is required');
  }

  const project = await Project.create({
    name,
    description,
    status,
    priority,
    deadline
  });

  res.status(201).json({
    message: 'Project created successfully',
    project
  });
});

export const getProjectById = async (req, res) => {
  
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        message: 'Project not found'
      });
    }

    res.status(200).json(project);

};


export const updateProject = async (req, res) => {

    const { name, description, status, priority, deadline } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        message: 'Project name is required'
      });
    }

    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { name, description, status, priority, deadline },
      { new: true, runValidators: true }
    );

    if (!project) {
      return res.status(404).json({
        message: 'Project not found'
      });
    }

    res.status(200).json({
      message: 'Project updated successfully',
      project
    });

   
};


export const deleteProject = async (req, res) => {
  
    const project = await Project.findByIdAndDelete(req.params.id);

    if (!project) {
      return res.status(404).json({
        message: 'Project not found'
      });
    }

    res.status(200).json({
      message: 'Project deleted successfully',
      project
    });

};
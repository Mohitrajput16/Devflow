
import asyncHandler from 'express-async-handler';
import Task from '../models/Task.js';
import Project from '../models/Project.js';

// Check whether the logged-in user can access the project
const checkProjectAccess = async (projectId, userId) => {
  return Project.findOne({
    _id: projectId,
    $or: [
      { owner: userId },
      { members: userId },
    ],
  });
};

// Get all tasks for a project
export const getTasks = asyncHandler(async (req, res) => {
  const { projectId } = req.query;

  if (!projectId) {
    res.status(400);
    throw new Error('Project ID is required');
  }

  const project = await checkProjectAccess(projectId, req.user._id);

  if (!project) {
    res.status(404);
    throw new Error('Project not found or access denied');
  }

  const tasks = await Task.find({ project: projectId })
    .populate('assignedTo', 'name email')
    .populate('createdBy', 'name email')
    .sort({ createdAt: -1 });

  res.status(200).json(tasks);
});

// Create a task
export const createTask = asyncHandler(async (req, res) => {
  const {
    title,
    description,
    project,
    assignedTo,
    status,
    priority,
    dueDate,
  } = req.body;

  if (!title || !project) {
    res.status(400);
    throw new Error('Task title and project are required');
  }

  const projectExists = await checkProjectAccess(project, req.user._id);

  if (!projectExists) {
    res.status(404);
    throw new Error('Project not found or access denied');
  }

  const task = await Task.create({
    title,
    description,
    project,
    assignedTo: assignedTo || null,
    status,
    priority,
    dueDate: dueDate || undefined,
    createdBy: req.user._id,
  });

  const populatedTask = await Task.findById(task._id)
    .populate('assignedTo', 'name email')
    .populate('createdBy', 'name email');

  res.status(201).json(populatedTask);
});

// Update a task
export const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }

  const project = await checkProjectAccess(task.project, req.user._id);

  if (!project) {
    res.status(403);
    throw new Error('Not authorized to update this task');
  }

  const allowedFields = [
    'title',
    'description',
    'assignedTo',
    'status',
    'priority',
    'dueDate',
  ];

  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      task[field] = req.body[field];
    }
  });

  await task.save();

  const updatedTask = await Task.findById(task._id)
    .populate('assignedTo', 'name email')
    .populate('createdBy', 'name email');

  res.status(200).json(updatedTask);
});

// Delete a task
export const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }

  const project = await checkProjectAccess(task.project, req.user._id);

  if (!project) {
    res.status(403);
    throw new Error('Not authorized to delete this task');
  }

  await task.deleteOne();

  res.status(200).json({
    message: 'Task deleted successfully',
  });
});

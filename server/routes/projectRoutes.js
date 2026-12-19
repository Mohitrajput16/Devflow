
import express from 'express';
import { body } from 'express-validator';

import { protect } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateRequest.js';
import { validateObjectId } from '../middleware/validateObjectId.js';

import {
  getProjects,
  createProject,
  getProjectById,
  updateProject,
  deleteProject,
} from '../controllers/projectController.js';

const router = express.Router();

const projectValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Project name is required'),

  body('status')
    .optional()
    .isIn(['Planning', 'In Progress', 'Completed'])
    .withMessage('Invalid project status'),

  body('priority')
    .optional()
    .isIn(['Low', 'Medium', 'High'])
    .withMessage('Invalid project priority'),

  body('deadline')
    .optional({ values: 'falsy' })
    .isISO8601()
    .withMessage('Deadline must be a valid date'),
];

// All project routes require authentication
router.use(protect);

// Get all accessible projects
router.get('/', getProjects);

// Create project
router.post('/', projectValidation, validateRequest, createProject);

// Get one project
router.get('/:id', validateObjectId, getProjectById);

// Update project
router.put(
  '/:id',
  validateObjectId,
  projectValidation,
  validateRequest,
  updateProject
);

// Delete project
router.delete('/:id', validateObjectId, deleteProject);

export default router;

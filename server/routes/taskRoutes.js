
import express from 'express';
import { body, param } from 'express-validator';

import { protect } from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/validateRequest.js';
import { validateObjectId } from '../middleware/validateObjectId.js';

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from '../controllers/taskController.js';

const router = express.Router();

// All task routes require login
router.use(protect);

// Get tasks for a project
router.get('/', getTasks);

// Create task
router.post(
  '/',
  [
    body('title')
      .trim()
      .notEmpty()
      .withMessage('Task title is required'),

    body('project')
      .isMongoId()
      .withMessage('Valid project ID is required'),

    body('status')
      .optional()
      .isIn(['To Do', 'In Progress', 'Completed'])
      .withMessage('Invalid task status'),

    body('priority')
      .optional()
      .isIn(['Low', 'Medium', 'High'])
      .withMessage('Invalid task priority'),

    body('dueDate')
      .optional({ values: 'falsy' })
      .isISO8601()
      .withMessage('Invalid due date'),

    validateRequest,
  ],
  createTask
);

// Update task
router.put(
  '/:id',
  validateObjectId,
  [
    body('title').optional().trim().notEmpty(),
    body('status')
      .optional()
      .isIn(['To Do', 'In Progress', 'Completed']),
    body('priority')
      .optional()
      .isIn(['Low', 'Medium', 'High']),
    body('dueDate')
      .optional({ values: 'falsy' })
      .isISO8601(),
    validateRequest,
  ],
  updateTask
);

// Delete task
router.delete('/:id', validateObjectId, deleteTask);

export default router;

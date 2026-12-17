import express from 'express';
import { body } from 'express-validator';
import { validateRequest } from '../middleware/validateRequest.js';
import { validateObjectId } from '../middleware/validateObjectId.js';
import {
  getProjects,
  createProject,
  getProjectById,
  updateProject,
  deleteProject
} from '../controllers/projectController.js';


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
    .withMessage('Deadline must be a valid date')
];

const router = express.Router();

router.post('/', projectValidation, validateRequest, createProject);

router.put('/:id', projectValidation, validateRequest, updateProject);

router.get('/:id', validateObjectId, getProjectById);

router.put('/:id', validateObjectId, projectValidation, validateRequest, updateProject);

router.delete('/:id', validateObjectId, deleteProject);

router.get('/', getProjects);
router.post('/', createProject);
router.get('/:id', getProjectById);
router.put('/:id', updateProject);
router.delete('/:id', deleteProject);

export default router;
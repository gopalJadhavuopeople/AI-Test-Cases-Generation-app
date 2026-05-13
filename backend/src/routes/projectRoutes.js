import express from 'express';
import { projectController } from '../controllers/ProjectController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

router.post('/', (req, res, next) => projectController.createProject(req, res, next));
router.get('/', (req, res, next) => projectController.getProjects(req, res, next));
router.get('/:projectId', (req, res, next) => projectController.getProjectById(req, res, next));
router.put('/:projectId', (req, res, next) => projectController.updateProject(req, res, next));
router.delete('/:projectId', (req, res, next) => projectController.deleteProject(req, res, next));

export default router;

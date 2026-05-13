import express from 'express';
import { testCaseController } from '../controllers/TestCaseController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

router.post('/generate', (req, res, next) => testCaseController.generateTestCases(req, res, next));
router.get('/:projectId', (req, res, next) => testCaseController.getTestCases(req, res, next));
router.put('/:testCaseId', (req, res, next) => testCaseController.updateTestCase(req, res, next));
router.delete('/:testCaseId', (req, res, next) => testCaseController.deleteTestCase(req, res, next));

export default router;

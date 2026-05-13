import { testCaseService } from '../services/TestCaseService.js';
import { HTTP_STATUS } from '../config/constants.js';
import { logger } from '../utils/logger.js';

export class TestCaseController {
  async generateTestCases(req, res, next) {
    try {
      const { projectId, requirementId } = req.body;
      const userId = req.user.id;

      if (!projectId || !requirementId) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({
          success: false,
          message: 'projectId and requirementId are required',
        });
      }

      const testCases = await testCaseService.generateTestCases(
        userId,
        projectId,
        requirementId
      );

      res.status(HTTP_STATUS.CREATED).json({
        success: true,
        data: testCases,
        message: `${testCases.length} test cases generated successfully`,
      });
    } catch (error) {
      logger.error('Generate test cases controller error', error.message);
      next(error);
    }
  }

  async getTestCases(req, res, next) {
    try {
      const { projectId } = req.params;
      const userId = req.user.id;
      const filters = {
        module: req.query.module,
        priority: req.query.priority,
        scenarioType: req.query.scenarioType,
        type: req.query.type,
        status: req.query.status,
        limit: parseInt(req.query.limit) || 100,
        skip: parseInt(req.query.skip) || 0,
      };

      const testCases = await testCaseService.getTestCases(userId, projectId, filters);

      res.status(HTTP_STATUS.OK).json({
        success: true,
        data: testCases,
      });
    } catch (error) {
      logger.error('Get test cases controller error', error.message);
      next(error);
    }
  }

  async updateTestCase(req, res, next) {
    try {
      const { testCaseId } = req.params;
      const updates = req.body;

      const testCase = await testCaseService.updateTestCase(testCaseId, updates);

      res.status(HTTP_STATUS.OK).json({
        success: true,
        data: testCase,
      });
    } catch (error) {
      logger.error('Update test case controller error', error.message);
      next(error);
    }
  }

  async deleteTestCase(req, res, next) {
    try {
      const { testCaseId } = req.params;

      await testCaseService.deleteTestCase(testCaseId);

      res.status(HTTP_STATUS.OK).json({
        success: true,
        message: 'Test case deleted successfully',
      });
    } catch (error) {
      logger.error('Delete test case controller error', error.message);
      next(error);
    }
  }
}

export const testCaseController = new TestCaseController();

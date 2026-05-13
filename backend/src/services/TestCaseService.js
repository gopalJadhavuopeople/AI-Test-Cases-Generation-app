import { TestCase } from '../models/TestCase.js';
import { Project } from '../models/Project.js';
import { Requirement } from '../models/Requirement.js';
import { aiService } from './AIService.js';
import { HTTP_STATUS } from '../config/constants.js';
import { AppError } from '../middleware/errorHandler.js';
import { logger } from '../utils/logger.js';
import { v4 as uuidv4 } from 'uuid';

export class TestCaseService {
  async generateTestCases(userId, projectId, requirementId, requirementData) {
    try {
      logger.info('Starting test case generation', { userId, projectId, requirementId });

      // Get requirement details
      const requirement = await Requirement.findById(requirementId);
      if (!requirement) {
        throw new AppError('Requirement not found', HTTP_STATUS.NOT_FOUND);
      }

      // Generate test cases using AI
      const generatedTestCases = await aiService.generateTestCases(
        requirement.description,
        'FUNCTIONAL_TEST_CASE'
      );

      // Generate API test cases if requirement is API-related
      let apiTestCases = [];
      if (requirement.type === 'API Specification') {
        apiTestCases = await aiService.generateTestCases(
          requirement.description,
          'API_TEST_CASE'
        );
      }

      // Combine test cases
      const allTestCases = [...generatedTestCases, ...apiTestCases];

      // Check for duplicates
      const duplicateInfo = await aiService.detectDuplicates(allTestCases);

      // Save test cases to database
      const savedTestCases = [];
      const duplicateMap = new Map();

      // Build duplicate map
      duplicateInfo.forEach((dup) => {
        if (!duplicateMap.has(dup.originalIndex)) {
          duplicateMap.set(dup.originalIndex, []);
        }
        duplicateMap.get(dup.originalIndex).push(dup.duplicateIndex);
      });

      // Save test cases
      for (let i = 0; i < allTestCases.length; i++) {
        const tc = allTestCases[i];
        const testCaseId = tc.testCaseId || `TC_${uuidv4().substring(0, 8).toUpperCase()}`;

        const testCaseData = {
          userId,
          projectId,
          requirementId,
          testCaseId,
          title: tc.title,
          description: tc.description || '',
          module: tc.module || 'General',
          type: tc.type || 'Functional',
          scenarioType: tc.scenarioType || 'Positive',
          priority: tc.priority || 'Medium',
          preconditions: tc.preconditions || [],
          steps: tc.steps || [],
          testData: tc.testData || '',
          expectedResult: tc.expectedResult || '',
          tags: tc.tags || [],
          apiDetails: tc.apiDetails || null,
          isDuplicate: duplicateMap.has(i),
          generatedBy: {
            model: 'gpt-4',
            prompt: 'FUNCTIONAL_TEST_CASE',
            generatedAt: new Date(),
          },
        };

        const savedTestCase = await TestCase.create(testCaseData);
        savedTestCases.push(savedTestCase);
      }

      // Update project statistics
      await this.updateProjectStats(projectId);

      logger.info('Test cases generated successfully', { count: savedTestCases.length });

      return savedTestCases;
    } catch (error) {
      logger.error('Error generating test cases', error.message);
      throw error;
    }
  }

  async getTestCases(userId, projectId, filters = {}) {
    try {
      const query = { userId, projectId };

      if (filters.module) query.module = filters.module;
      if (filters.priority) query.priority = filters.priority;
      if (filters.scenarioType) query.scenarioType = filters.scenarioType;
      if (filters.type) query.type = filters.type;
      if (filters.status) query.status = filters.status;

      const testCases = await TestCase.find(query)
        .limit(filters.limit || 100)
        .skip(filters.skip || 0)
        .sort({ createdAt: -1 });

      return testCases;
    } catch (error) {
      logger.error('Error fetching test cases', error.message);
      throw error;
    }
  }

  async updateTestCase(testCaseId, updates) {
    try {
      const testCase = await TestCase.findByIdAndUpdate(testCaseId, updates, {
        new: true,
        runValidators: true,
      });

      if (!testCase) {
        throw new AppError('Test case not found', HTTP_STATUS.NOT_FOUND);
      }

      return testCase;
    } catch (error) {
      logger.error('Error updating test case', error.message);
      throw error;
    }
  }

  async deleteTestCase(testCaseId) {
    try {
      const testCase = await TestCase.findByIdAndDelete(testCaseId);

      if (!testCase) {
        throw new AppError('Test case not found', HTTP_STATUS.NOT_FOUND);
      }

      return testCase;
    } catch (error) {
      logger.error('Error deleting test case', error.message);
      throw error;
    }
  }

  async updateProjectStats(projectId) {
    try {
      const totalTestCases = await TestCase.countDocuments({ projectId });
      const criticalCount = await TestCase.countDocuments({ projectId, priority: 'Critical' });
      const highCount = await TestCase.countDocuments({ projectId, priority: 'High' });
      const mediumCount = await TestCase.countDocuments({ projectId, priority: 'Medium' });
      const lowCount = await TestCase.countDocuments({ projectId, priority: 'Low' });

      await Project.findByIdAndUpdate(projectId, {
        totalTestCases,
        testCasesByPriority: {
          critical: criticalCount,
          high: highCount,
          medium: mediumCount,
          low: lowCount,
        },
      });
    } catch (error) {
      logger.error('Error updating project stats', error.message);
    }
  }
}

export const testCaseService = new TestCaseService();

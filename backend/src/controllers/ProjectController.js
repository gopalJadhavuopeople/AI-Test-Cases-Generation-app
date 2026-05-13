import { Project } from '../models/Project.js';
import { HTTP_STATUS } from '../config/constants.js';
import { AppError } from '../middleware/errorHandler.js';
import { logger } from '../utils/logger.js';

export class ProjectController {
  async createProject(req, res, next) {
    try {
      const { name, description } = req.body;
      const userId = req.user.id;

      if (!name) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({
          success: false,
          message: 'Project name is required',
        });
      }

      const project = await Project.create({
        userId,
        name,
        description: description || '',
        testCasesByPriority: {
          critical: 0,
          high: 0,
          medium: 0,
          low: 0,
        },
      });

      res.status(HTTP_STATUS.CREATED).json({
        success: true,
        data: project,
      });
    } catch (error) {
      logger.error('Create project controller error', error.message);
      next(error);
    }
  }

  async getProjects(req, res, next) {
    try {
      const userId = req.user.id;

      const projects = await Project.find({ userId }).sort({ createdAt: -1 });

      res.status(HTTP_STATUS.OK).json({
        success: true,
        data: projects,
      });
    } catch (error) {
      logger.error('Get projects controller error', error.message);
      next(error);
    }
  }

  async getProjectById(req, res, next) {
    try {
      const { projectId } = req.params;
      const userId = req.user.id;

      const project = await Project.findOne({ _id: projectId, userId });

      if (!project) {
        throw new AppError('Project not found', HTTP_STATUS.NOT_FOUND);
      }

      res.status(HTTP_STATUS.OK).json({
        success: true,
        data: project,
      });
    } catch (error) {
      logger.error('Get project controller error', error.message);
      next(error);
    }
  }

  async updateProject(req, res, next) {
    try {
      const { projectId } = req.params;
      const userId = req.user.id;
      const updates = req.body;

      const project = await Project.findOneAndUpdate(
        { _id: projectId, userId },
        updates,
        { new: true, runValidators: true }
      );

      if (!project) {
        throw new AppError('Project not found', HTTP_STATUS.NOT_FOUND);
      }

      res.status(HTTP_STATUS.OK).json({
        success: true,
        data: project,
      });
    } catch (error) {
      logger.error('Update project controller error', error.message);
      next(error);
    }
  }

  async deleteProject(req, res, next) {
    try {
      const { projectId } = req.params;
      const userId = req.user.id;

      const project = await Project.findOneAndDelete({ _id: projectId, userId });

      if (!project) {
        throw new AppError('Project not found', HTTP_STATUS.NOT_FOUND);
      }

      res.status(HTTP_STATUS.OK).json({
        success: true,
        message: 'Project deleted successfully',
      });
    } catch (error) {
      logger.error('Delete project controller error', error.message);
      next(error);
    }
  }
}

export const projectController = new ProjectController();

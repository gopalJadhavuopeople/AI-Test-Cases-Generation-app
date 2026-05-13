import jwt from 'jsonwebtoken';
import { HTTP_STATUS } from '../config/constants.js';
import { AppError } from './errorHandler.js';

export const authenticate = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      throw new AppError('No authentication token provided', HTTP_STATUS.UNAUTHORIZED);
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      throw new AppError('Invalid or expired token', HTTP_STATUS.UNAUTHORIZED);
    }
    next(error);
  }
};

export const authorize = (roles = []) => {
  return (req, res, next) => {
    if (!req.user) {
      throw new AppError('User not authenticated', HTTP_STATUS.UNAUTHORIZED);
    }

    if (roles.length && !roles.includes(req.user.role)) {
      throw new AppError('Insufficient permissions', HTTP_STATUS.FORBIDDEN);
    }

    next();
  };
};

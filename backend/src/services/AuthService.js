import bcryptjs from 'bcryptjs';
import { User } from '../models/User.js';
import { generateToken } from '../utils/jwt.js';
import { HTTP_STATUS } from '../config/constants.js';
import { AppError } from '../middleware/errorHandler.js';
import { logger } from '../utils/logger.js';

export class AuthService {
  async register(name, email, password) {
    try {
      // Check if user already exists
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        throw new AppError('User with this email already exists', HTTP_STATUS.BAD_REQUEST);
      }

      // Hash password
      const hashedPassword = await bcryptjs.hash(password, 10);

      // Create user
      const user = await User.create({
        name,
        email,
        password: hashedPassword,
      });

      // Generate token
      const token = generateToken({
        id: user._id,
        email: user.email,
        role: user.role,
      });

      logger.info('User registered successfully', { email });

      return {
        user: this.sanitizeUser(user),
        token,
      };
    } catch (error) {
      logger.error('Registration error', error.message);
      throw error;
    }
  }

  async login(email, password) {
    try {
      // Find user and select password field
      const user = await User.findOne({ email }).select('+password');
      if (!user) {
        throw new AppError('Invalid email or password', HTTP_STATUS.UNAUTHORIZED);
      }

      // Verify password
      const isPasswordValid = await bcryptjs.compare(password, user.password);
      if (!isPasswordValid) {
        throw new AppError('Invalid email or password', HTTP_STATUS.UNAUTHORIZED);
      }

      // Update last login
      user.lastLogin = new Date();
      await user.save();

      // Generate token
      const token = generateToken({
        id: user._id,
        email: user.email,
        role: user.role,
      });

      logger.info('User logged in successfully', { email });

      return {
        user: this.sanitizeUser(user),
        token,
      };
    } catch (error) {
      logger.error('Login error', error.message);
      throw error;
    }
  }

  async getUserById(userId) {
    try {
      const user = await User.findById(userId);
      if (!user) {
        throw new AppError('User not found', HTTP_STATUS.NOT_FOUND);
      }
      return user;
    } catch (error) {
      logger.error('Error fetching user', error.message);
      throw error;
    }
  }

  sanitizeUser(user) {
    const userObj = user.toObject ? user.toObject() : user;
    delete userObj.password;
    return userObj;
  }
}

export const authService = new AuthService();

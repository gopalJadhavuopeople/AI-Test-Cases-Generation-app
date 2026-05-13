import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      required: [true, 'Project name is required'],
    },
    description: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['active', 'archived', 'completed'],
      default: 'active',
    },
    totalRequirements: {
      type: Number,
      default: 0,
    },
    totalTestCases: {
      type: Number,
      default: 0,
    },
    testCasesByPriority: {
      critical: Number,
      high: Number,
      medium: Number,
      low: Number,
    },
    members: [
      {
        userId: mongoose.Schema.Types.ObjectId,
        role: String,
      },
    ],
    settings: {
      autoGenerateOnRequirementCreation: {
        type: Boolean,
        default: true,
      },
      aiModel: {
        type: String,
        default: 'gpt-4',
      },
      language: {
        type: String,
        default: 'en',
      },
    },
  },
  {
    timestamps: true,
  }
);

projectSchema.index({ userId: 1 });

export const Project = mongoose.model('Project', projectSchema);

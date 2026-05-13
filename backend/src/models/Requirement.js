import mongoose from 'mongoose';

const requirementSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Requirement title is required'],
    },
    description: {
      type: String,
      required: [true, 'Requirement description is required'],
    },
    type: {
      type: String,
      enum: ['User Story', 'Document', 'Plain Text', 'API Specification', 'Acceptance Criteria'],
      default: 'User Story',
    },
    source: {
      type: String,
      enum: ['manual', 'jira', 'file_upload'],
      default: 'manual',
    },
    fileUrl: {
      type: String,
      default: null,
    },
    jiraStoryId: {
      type: String,
      default: null,
    },
    acceptanceCriteria: [
      {
        criterion: String,
      },
    ],
    analysisResult: {
      userRoles: [String],
      businessRules: [String],
      validations: [String],
      workflowConditions: [String],
      securityScenarios: [String],
    },
    status: {
      type: String,
      enum: ['draft', 'processing', 'completed', 'failed'],
      default: 'draft',
    },
  },
  {
    timestamps: true,
  }
);

export const Requirement = mongoose.model('Requirement', requirementSchema);

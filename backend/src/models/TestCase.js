import mongoose from 'mongoose';

const testCaseSchema = new mongoose.Schema(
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
    requirementId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Requirement',
      required: true,
    },
    testCaseId: {
      type: String,
      required: true,
      unique: true,
    },
    title: {
      type: String,
      required: [true, 'Test case title is required'],
    },
    description: {
      type: String,
      default: '',
    },
    module: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['Functional', 'API', 'Integration', 'Performance', 'Security', 'E2E'],
      default: 'Functional',
    },
    scenarioType: {
      type: String,
      enum: ['Positive', 'Negative', 'Edge Case', 'Boundary', 'Authorization', 'Validation'],
      default: 'Positive',
    },
    priority: {
      type: String,
      enum: ['Critical', 'High', 'Medium', 'Low'],
      default: 'Medium',
    },
    preconditions: [String],
    steps: [
      {
        stepNumber: Number,
        action: String,
        expectedResult: String,
      },
    ],
    testData: {
      type: String,
      default: '',
    },
    expectedResult: {
      type: String,
      required: true,
    },
    apiDetails: {
      method: String,
      endpoint: String,
      headers: mongoose.Schema.Types.Mixed,
      requestBody: mongoose.Schema.Types.Mixed,
      expectedStatusCode: Number,
      expectedResponse: mongoose.Schema.Types.Mixed,
    },
    tags: [String],
    status: {
      type: String,
      enum: ['draft', 'review', 'approved', 'executed', 'failed'],
      default: 'draft',
    },
    isDuplicate: {
      type: Boolean,
      default: false,
    },
    duplicateOf: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'TestCase',
      default: null,
    },
    generatedBy: {
      model: String,
      prompt: String,
      generatedAt: Date,
    },
  },
  {
    timestamps: true,
  }
);

testCaseSchema.index({ userId: 1, projectId: 1, requirementId: 1 });
testCaseSchema.index({ testCaseId: 1 });
testCaseSchema.index({ module: 1, priority: 1 });

export const TestCase = mongoose.model('TestCase', testCaseSchema);

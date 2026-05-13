# Database Schema Documentation

## Overview

The application uses MongoDB as the primary database. This document describes all collections, their schemas, and relationships.

## Collections

### 1. Users Collection

Stores user account information and authentication data.

```javascript
{
  _id: ObjectId,
  name: String,                    // User's full name
  email: String,                   // Email (unique, required)
  password: String,                // Hashed password (never stored plain)
  role: String,                    // "user" | "manager" | "admin"
  avatar: String,                  // Optional profile picture URL
  isActive: Boolean,               // Account status
  lastLogin: Date,                 // Last login timestamp
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `email` (unique)
- `createdAt`

---

### 2. Projects Collection

Contains project information and aggregated statistics.

```javascript
{
  _id: ObjectId,
  userId: ObjectId,                // Reference to User
  name: String,                    // Project name (required)
  description: String,             // Optional project description
  status: String,                  // "active" | "archived" | "completed"
  
  // Statistics
  totalRequirements: Number,       // Count of requirements
  totalTestCases: Number,          // Count of test cases
  
  testCasesByPriority: {
    critical: Number,
    high: Number,
    medium: Number,
    low: Number
  },
  
  // Project Members
  members: [
    {
      userId: ObjectId,
      role: String                 // "owner" | "editor" | "viewer"
    }
  ],
  
  // Settings
  settings: {
    autoGenerateOnRequirementCreation: Boolean,
    aiModel: String,              // "gpt-4" | "gpt-3.5-turbo"
    language: String              // "en" | "es" | "fr"
  },
  
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `userId`
- `status`
- `createdAt`

---

### 3. Requirements Collection

Stores requirements that are used to generate test cases.

```javascript
{
  _id: ObjectId,
  userId: ObjectId,                // Reference to User (creator)
  projectId: ObjectId,             // Reference to Project
  title: String,                   // Requirement title
  description: String,             // Full requirement description (required)
  
  // Source Information
  type: String,                    // "User Story" | "Document" | "Plain Text" | "API Specification" | "Acceptance Criteria"
  source: String,                  // "manual" | "jira" | "file_upload"
  fileUrl: String,                 // URL to uploaded file (optional)
  jiraStoryId: String,             // Jira story ID (optional)
  
  // Acceptance Criteria
  acceptanceCriteria: [
    {
      criterion: String            // Individual criterion
    }
  ],
  
  // AI Analysis Results
  analysisResult: {
    userRoles: [String],           // Identified user roles
    businessRules: [String],       // Extracted business rules
    validations: [String],         // Validation rules
    workflowConditions: [String],  // Workflow conditions
    securityScenarios: [String]    // Security scenarios
  },
  
  status: String,                  // "draft" | "processing" | "completed" | "failed"
  
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `userId`
- `projectId`
- `status`

---

### 4. TestCases Collection

The main collection storing generated test cases.

```javascript
{
  _id: ObjectId,
  userId: ObjectId,                // Reference to User (creator)
  projectId: ObjectId,             // Reference to Project
  requirementId: ObjectId,         // Reference to Requirement
  
  // Test Case Identity
  testCaseId: String,              // Unique identifier (e.g., "TC_001")
  title: String,                   // Test case title (required)
  description: String,             // Optional detailed description
  
  // Classification
  module: String,                  // Feature/module name (required)
  type: String,                    // "Functional" | "API" | "Integration" | "Performance" | "Security" | "E2E"
  scenarioType: String,            // "Positive" | "Negative" | "Edge Case" | "Boundary" | "Authorization" | "Validation"
  priority: String,                // "Critical" | "High" | "Medium" | "Low"
  
  // Test Execution Details
  preconditions: [String],         // Setup requirements
  
  steps: [
    {
      stepNumber: Number,          // Sequence number
      action: String,              // What to do
      expectedResult: String       // What should happen
    }
  ],
  
  testData: String,                // Specific test values (e.g., username, email)
  expectedResult: String,          // Final expected outcome (required)
  
  // API-Specific Details
  apiDetails: {
    method: String,                // "GET" | "POST" | "PUT" | "DELETE" | "PATCH"
    endpoint: String,              // API endpoint path
    headers: Object,               // HTTP headers
    requestBody: Object,           // Request payload
    expectedStatusCode: Number,    // Expected HTTP status
    expectedResponse: Object       // Expected response structure
  },
  
  // Organization
  tags: [String],                  // Labels for filtering
  status: String,                  // "draft" | "review" | "approved" | "executed" | "failed"
  
  // Duplicate Management
  isDuplicate: Boolean,            // Marked as duplicate
  duplicateOf: ObjectId,           // Reference to original test case
  
  // Generation Info
  generatedBy: {
    model: String,                 // AI model used
    prompt: String,                // Prompt type used
    generatedAt: Date              // Generation timestamp
  },
  
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `userId`, `projectId`, `requirementId` (compound)
- `testCaseId` (unique)
- `module`, `priority`
- `status`

---

### 5. ExportHistory Collection

Tracks exports and downloads of test cases.

```javascript
{
  _id: ObjectId,
  userId: ObjectId,                // Reference to User
  projectId: ObjectId,             // Reference to Project
  
  testCaseIds: [ObjectId],         // Array of exported test case IDs
  
  // Export Details
  format: String,                  // "excel" | "csv" | "pdf" | "json"
  fileName: String,                // Generated file name
  fileUrl: String,                 // URL to download file
  
  totalTestCases: Number,          // Count of exported test cases
  status: String,                  // "pending" | "completed" | "failed"
  errorMessage: String,            // Error details if failed
  
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `userId`, `projectId` (compound)
- `createdAt`

---

## Relationships

### Entity Relationship Diagram

```
Users (1) ──────────── (Many) Projects
  │
  ├──────────────────── (Many) Requirements
  │
  ├──────────────────── (Many) TestCases
  │
  └──────────────────── (Many) ExportHistory

Projects (1) ──────────── (Many) Requirements
  │
  ├──────────────────── (Many) TestCases
  │
  └──────────────────── (Many) ExportHistory

Requirements (1) ──────────── (Many) TestCases

TestCases (1) ──────────── (1) TestCases (self-referencing for duplicates)
```

## Migration Scripts

### Create Indexes

```javascript
// User indexes
db.users.createIndex({ email: 1 }, { unique: true })

// Project indexes
db.projects.createIndex({ userId: 1 })
db.projects.createIndex({ status: 1 })

// Requirement indexes
db.requirements.createIndex({ userId: 1 })
db.requirements.createIndex({ projectId: 1 })

// TestCase indexes
db.testcases.createIndex({ userId: 1, projectId: 1, requirementId: 1 })
db.testcases.createIndex({ testCaseId: 1 }, { unique: true })
db.testcases.createIndex({ module: 1, priority: 1 })

// ExportHistory indexes
db.exporthistory.createIndex({ userId: 1, projectId: 1 })
```

## Data Validation Rules

### User Validation
- Email: Must be unique, valid email format
- Password: Minimum 6 characters (hashed before storage)
- Role: Must be one of ["user", "manager", "admin"]

### Project Validation
- Name: Required, max 100 characters
- Status: Must be one of ["active", "archived", "completed"]
- userId: Must reference valid User

### Requirement Validation
- Title: Required
- Description: Required, max 5000 characters
- Type: Must be one of allowed types
- Source: Must be one of ["manual", "jira", "file_upload"]

### TestCase Validation
- TestCaseId: Must be unique
- Title: Required
- Priority: Must be one of ["Critical", "High", "Medium", "Low"]
- Type: Must be one of allowed test types

## Backup and Recovery

```bash
# Backup database
mongodump --uri "mongodb://localhost:27017/ai-test-case-generator" --out ./backup

# Restore database
mongorestore --uri "mongodb://localhost:27017/ai-test-case-generator" ./backup
```

## Performance Considerations

1. **Indexing Strategy**: All frequently queried fields have indexes
2. **Query Optimization**: Compound indexes for multi-field queries
3. **Collection Growth**: Archive old data periodically
4. **Aggregation**: Use MongoDB aggregation pipeline for complex queries

## Future Extensions

- Add audit logs collection
- Add activity/notification collection
- Add team collaboration collection
- Add usage metrics collection

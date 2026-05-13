# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

All endpoints except `/auth/register` and `/auth/login` require a Bearer token in the Authorization header:

```
Authorization: Bearer <jwt_token>
```

---

## Authentication Endpoints

### Register User
**POST** `/auth/register`

Register a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Responses:**
- 400: `{ "message": "User with this email already exists" }`
- 400: `{ "message": "Name, email, and password are required" }`

---

### Login User
**POST** `/auth/login`

Login with existing credentials.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "user": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "lastLogin": "2024-05-13T10:30:00Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Responses:**
- 401: `{ "message": "Invalid email or password" }`
- 400: `{ "message": "Email and password are required" }`

---

### Get User Profile
**GET** `/auth/profile`

Get authenticated user's profile.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "avatar": "https://...",
    "isActive": true,
    "lastLogin": "2024-05-13T10:30:00Z"
  }
}
```

---

## Project Endpoints

### Create Project
**POST** `/projects`

Create a new project.

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "E-Commerce Platform",
  "description": "Testing e-commerce platform features"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "userId": "507f1f77bcf86cd799439011",
    "name": "E-Commerce Platform",
    "description": "Testing e-commerce platform features",
    "status": "active",
    "totalRequirements": 0,
    "totalTestCases": 0,
    "testCasesByPriority": {
      "critical": 0,
      "high": 0,
      "medium": 0,
      "low": 0
    },
    "createdAt": "2024-05-13T10:30:00Z",
    "updatedAt": "2024-05-13T10:30:00Z"
  }
}
```

---

### Get All Projects
**GET** `/projects`

List all projects for the authenticated user.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "name": "E-Commerce Platform",
      "status": "active",
      "totalTestCases": 45,
      ...
    }
  ]
}
```

---

### Get Project Details
**GET** `/projects/:projectId`

Get detailed information about a specific project.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Path Parameters:**
- `projectId` (string, required): Project ID

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "E-Commerce Platform",
    "totalTestCases": 45,
    ...
  }
}
```

**Error Responses:**
- 404: `{ "message": "Project not found" }`

---

### Update Project
**PUT** `/projects/:projectId`

Update project information.

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Path Parameters:**
- `projectId` (string, required): Project ID

**Request Body:**
```json
{
  "name": "Updated Project Name",
  "description": "Updated description",
  "status": "archived"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Updated Project Name",
    ...
  }
}
```

---

### Delete Project
**DELETE** `/projects/:projectId`

Delete a project and all associated data.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Path Parameters:**
- `projectId` (string, required): Project ID

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Project deleted successfully"
}
```

---

## Test Case Endpoints

### Generate Test Cases
**POST** `/test-cases/generate`

Generate test cases from a requirement.

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "projectId": "507f1f77bcf86cd799439012",
  "requirementId": "507f1f77bcf86cd799439013"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439014",
      "testCaseId": "TC_001",
      "title": "Verify successful login",
      "module": "Authentication",
      "type": "Functional",
      "scenarioType": "Positive",
      "priority": "High",
      "preconditions": ["User account exists", "User is logged out"],
      "steps": [
        {
          "stepNumber": 1,
          "action": "Navigate to login page",
          "expectedResult": "Login form is displayed"
        }
      ],
      "expectedResult": "User is logged in successfully",
      ...
    }
  ],
  "message": "15 test cases generated successfully"
}
```

---

### Get Test Cases
**GET** `/test-cases/:projectId`

List test cases for a project with optional filters.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Path Parameters:**
- `projectId` (string, required): Project ID

**Query Parameters:**
- `module` (string, optional): Filter by module
- `priority` (string, optional): Filter by priority (Critical, High, Medium, Low)
- `scenarioType` (string, optional): Filter by scenario type
- `type` (string, optional): Filter by test type
- `status` (string, optional): Filter by status
- `limit` (number, optional): Number of results (default: 100)
- `skip` (number, optional): Number of results to skip for pagination (default: 0)

**Example Request:**
```
GET /test-cases/507f1f77bcf86cd799439012?priority=High&limit=50&skip=0
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439014",
      "testCaseId": "TC_001",
      "title": "Verify successful login",
      ...
    }
  ]
}
```

---

### Update Test Case
**PUT** `/test-cases/:testCaseId`

Update a test case.

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Path Parameters:**
- `testCaseId` (string, required): Test Case ID

**Request Body:**
```json
{
  "status": "approved",
  "priority": "Critical",
  "tags": ["login", "critical", "ui"]
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439014",
    "status": "approved",
    "priority": "Critical",
    ...
  }
}
```

---

### Delete Test Case
**DELETE** `/test-cases/:testCaseId`

Delete a test case.

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Path Parameters:**
- `testCaseId` (string, required): Test Case ID

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Test case deleted successfully"
}
```

---

## Error Handling

All error responses follow this format:

```json
{
  "success": false,
  "error": {
    "status": 400,
    "message": "Error description"
  }
}
```

### Common Error Codes

| Code | Message | Description |
|------|---------|-------------|
| 400 | Bad Request | Invalid request parameters |
| 401 | Unauthorized | Missing or invalid authentication token |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource not found |
| 500 | Internal Server Error | Server error |

---

## Rate Limiting

Currently, there is no rate limiting. Rate limiting may be implemented in future versions.

---

## Response Format

All successful responses follow this format:

```json
{
  "success": true,
  "data": {...},
  "message": "Optional message"
}
```

---

## Example Usage with cURL

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Create Project
```bash
curl -X POST http://localhost:5000/api/projects \
  -H "Authorization: Bearer <your_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My Project",
    "description": "Project description"
  }'
```

### Generate Test Cases
```bash
curl -X POST http://localhost:5000/api/test-cases/generate \
  -H "Authorization: Bearer <your_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "projectId": "507f1f77bcf86cd799439012",
    "requirementId": "507f1f77bcf86cd799439013"
  }'
```

---

## Changelog

### v1.0.0 (2024-05-13)
- Initial API release
- Authentication endpoints
- Project management
- Test case generation and management

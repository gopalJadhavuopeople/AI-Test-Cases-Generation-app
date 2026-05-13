# Example Prompts and Generated Test Cases

## Prompt 1: User Story

### Input Requirement
**User Story:**
```
As a user, I want to be able to log in with my email and password
So that I can access my personal dashboard and test case history
```

**Acceptance Criteria:**
1. User should see a login form with email and password fields
2. Invalid credentials should display an error message
3. Valid login should redirect to dashboard
4. Session should persist for 7 days
5. Logout should clear the session

### Generated Test Cases

```json
[
  {
    "testCaseId": "TC_LOGIN_001",
    "title": "Verify successful login with valid credentials",
    "module": "Authentication",
    "type": "Functional",
    "scenarioType": "Positive",
    "priority": "Critical",
    "preconditions": [
      "User account exists in the system",
      "User is not already logged in",
      "Login page is accessible"
    ],
    "steps": [
      {
        "stepNumber": 1,
        "action": "Navigate to login page",
        "expectedResult": "Login form is displayed with email and password fields"
      },
      {
        "stepNumber": 2,
        "action": "Enter valid email address in email field",
        "expectedResult": "Email is entered successfully"
      },
      {
        "stepNumber": 3,
        "action": "Enter valid password in password field",
        "expectedResult": "Password is masked with asterisks"
      },
      {
        "stepNumber": 4,
        "action": "Click 'Sign In' button",
        "expectedResult": "Loading indicator appears briefly"
      },
      {
        "stepNumber": 5,
        "action": "Wait for page redirect",
        "expectedResult": "User is redirected to dashboard page"
      }
    ],
    "testData": "email: john@example.com, password: ValidPassword123",
    "expectedResult": "User is logged in successfully and can see personal dashboard with test case history",
    "tags": ["login", "authentication", "critical", "user-flow"]
  },
  {
    "testCaseId": "TC_LOGIN_002",
    "title": "Verify login fails with invalid email",
    "module": "Authentication",
    "type": "Functional",
    "scenarioType": "Negative",
    "priority": "High",
    "preconditions": [
      "Login page is accessible",
      "User is not already logged in"
    ],
    "steps": [
      {
        "stepNumber": 1,
        "action": "Navigate to login page",
        "expectedResult": "Login form is displayed"
      },
      {
        "stepNumber": 2,
        "action": "Enter invalid email 'notanemail'",
        "expectedResult": "Email is entered in field"
      },
      {
        "stepNumber": 3,
        "action": "Enter any password",
        "expectedResult": "Password is entered"
      },
      {
        "stepNumber": 4,
        "action": "Click 'Sign In' button",
        "expectedResult": "Error message is displayed"
      }
    ],
    "testData": "email: notanemail, password: AnyPassword123",
    "expectedResult": "Error message 'Invalid email or password' is shown",
    "tags": ["login", "validation", "negative"]
  },
  {
    "testCaseId": "TC_LOGIN_003",
    "title": "Verify login fails with incorrect password",
    "module": "Authentication",
    "type": "Functional",
    "scenarioType": "Negative",
    "priority": "High",
    "preconditions": [
      "User account exists with known email",
      "Login page is accessible"
    ],
    "steps": [
      {
        "stepNumber": 1,
        "action": "Enter valid email",
        "expectedResult": "Email is accepted"
      },
      {
        "stepNumber": 2,
        "action": "Enter incorrect password",
        "expectedResult": "Password field accepts input"
      },
      {
        "stepNumber": 3,
        "action": "Click 'Sign In' button",
        "expectedResult": "Request is sent to server"
      }
    ],
    "testData": "email: john@example.com, password: WrongPassword123",
    "expectedResult": "Error message displayed: 'Invalid email or password'",
    "tags": ["login", "security", "negative"]
  },
  {
    "testCaseId": "TC_LOGIN_004",
    "title": "Verify session persists for 7 days",
    "module": "Authentication",
    "type": "Functional",
    "scenarioType": "Positive",
    "priority": "Medium",
    "preconditions": [
      "User is logged in",
      "Session token is stored in localStorage"
    ],
    "steps": [
      {
        "stepNumber": 1,
        "action": "Check browser localStorage for auth token",
        "expectedResult": "Auth token is present"
      },
      {
        "stepNumber": 2,
        "action": "Verify token expiry date",
        "expectedResult": "Token expiry is set to 7 days from login"
      },
      {
        "stepNumber": 3,
        "action": "Close and reopen browser after 1 day",
        "expectedResult": "Session is still active"
      },
      {
        "stepNumber": 4,
        "action": "Navigate to protected route",
        "expectedResult": "Access is granted without re-login"
      }
    ],
    "testData": "Valid auth token with 7-day expiry",
    "expectedResult": "Session persists for full 7 days, then expires",
    "tags": ["session", "persistence", "security"]
  },
  {
    "testCaseId": "TC_LOGIN_005",
    "title": "Verify logout clears session",
    "module": "Authentication",
    "type": "Functional",
    "scenarioType": "Positive",
    "priority": "High",
    "preconditions": [
      "User is logged in",
      "User is on dashboard"
    ],
    "steps": [
      {
        "stepNumber": 1,
        "action": "Click logout button",
        "expectedResult": "Confirmation dialog appears"
      },
      {
        "stepNumber": 2,
        "action": "Confirm logout",
        "expectedResult": "User is redirected to login page"
      },
      {
        "stepNumber": 3,
        "action": "Check browser localStorage",
        "expectedResult": "Auth token is removed"
      },
      {
        "stepNumber": 4,
        "action": "Try accessing dashboard directly",
        "expectedResult": "User is redirected to login page"
      }
    ],
    "testData": "Valid logged-in session",
    "expectedResult": "Session is completely cleared, user cannot access protected routes",
    "tags": ["logout", "session", "security"]
  }
]
```

## Prompt 2: API Specification

### Input Requirement
**API Endpoint:**
```
POST /api/projects
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "My Project",
  "description": "Project description"
}
```

### Generated Test Cases

```json
[
  {
    "testCaseId": "API_TC_001",
    "title": "Create project with valid data",
    "module": "API",
    "type": "API",
    "scenarioType": "Positive",
    "priority": "Critical",
    "preconditions": [
      "User is authenticated with valid token",
      "MongoDB is running"
    ],
    "steps": [
      {
        "stepNumber": 1,
        "action": "Send POST request to /api/projects",
        "expectedResult": "Request is accepted"
      },
      {
        "stepNumber": 2,
        "action": "Verify response status code",
        "expectedResult": "Response status is 201 Created"
      },
      {
        "stepNumber": 3,
        "action": "Verify response body",
        "expectedResult": "Response contains project object with _id, name, description"
      }
    ],
    "apiDetails": {
      "method": "POST",
      "endpoint": "/api/projects",
      "headers": {
        "Authorization": "Bearer valid_jwt_token",
        "Content-Type": "application/json"
      },
      "requestBody": {
        "name": "E-Commerce Platform",
        "description": "Testing e-commerce features"
      },
      "expectedStatusCode": 201,
      "expectedResponse": {
        "success": true,
        "data": {
          "_id": "uuid",
          "name": "E-Commerce Platform",
          "description": "Testing e-commerce features",
          "status": "active",
          "totalTestCases": 0
        }
      }
    },
    "testData": "Bearer token, project name, description",
    "expectedResult": "Project created successfully with 201 status",
    "tags": ["api", "post", "create"]
  },
  {
    "testCaseId": "API_TC_002",
    "title": "Create project without authentication",
    "module": "API",
    "type": "API",
    "scenarioType": "Authorization",
    "priority": "Critical",
    "preconditions": [
      "No authentication token provided"
    ],
    "steps": [
      {
        "stepNumber": 1,
        "action": "Send POST request without Authorization header",
        "expectedResult": "Request is sent"
      },
      {
        "stepNumber": 2,
        "action": "Check response status",
        "expectedResult": "Response status is 401 Unauthorized"
      }
    ],
    "apiDetails": {
      "method": "POST",
      "endpoint": "/api/projects",
      "headers": {
        "Content-Type": "application/json"
      },
      "requestBody": {
        "name": "Test Project"
      },
      "expectedStatusCode": 401,
      "expectedResponse": {
        "success": false,
        "error": {
          "message": "No authentication token provided"
        }
      }
    },
    "testData": "No token provided",
    "expectedResult": "401 Unauthorized error returned",
    "tags": ["api", "security", "authentication"]
  }
]
```

## Usage Notes

These examples demonstrate:
1. **Functional Test Cases**: User journey workflows
2. **API Test Cases**: REST endpoint validation
3. **Negative Scenarios**: Error handling
4. **Edge Cases**: Boundary conditions
5. **Security Scenarios**: Authorization testing

---

For more information on test case generation, refer to [API Documentation](./docs/API_DOCUMENTATION.md)

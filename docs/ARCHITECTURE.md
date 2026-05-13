# Architecture Documentation

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         Frontend (React)                         │
│   ┌──────────────────────────────────────────────────────────┐  │
│   │ Pages: Login, Dashboard, Generate, History, Settings    │  │
│   │ Components: Layout, Forms, Tables, Cards, Dialogs       │  │
│   │ State: Zustand (Auth, Projects, TestCases)              │  │
│   └──────────────────────────────────────────────────────────┘  │
│                             │                                    │
│                             ▼                                    │
│                    ┌────────────────────┐                       │
│                    │   API Client       │                       │
│                    │   (Axios)          │                       │
│                    └────────────────────┘                       │
└────────────────────────────┬───────────────────────────────────┘
                             │ HTTP/REST
                             │
        ┌────────────────────┴───────────────────────┐
        │                                            │
┌───────▼──────────────────────────────────────────┐│
│             Backend (Node.js/Express)            ││
│  ┌──────────────────────────────────────────────┐││
│  │ Routes Layer                                 │││
│  │ /auth, /projects, /test-cases, /export      │││
│  └──────────────────────────────────────────────┘││
│                      │                           ││
│                      ▼                           ││
│  ┌──────────────────────────────────────────────┐││
│  │ Controller Layer                             │││
│  │ - AuthController                            │││
│  │ - ProjectController                         │││
│  │ - TestCaseController                        │││
│  │ - ExportController (future)                 │││
│  └──────────────────────────────────────────────┘││
│                      │                           ││
│                      ▼                           ││
│  ┌──────────────────────────────────────────────┐││
│  │ Service Layer                                │││
│  │ - AuthService (login, register)             │││
│  │ - ProjectService (CRUD)                     │││
│  │ - TestCaseService (generation, filtering)   │││
│  │ - AIService (OpenAI integration)            │││
│  │ - ExportService (future)                    │││
│  └──────────────────────────────────────────────┘││
│                      │                           ││
│                      ▼                           ││
│  ┌──────────────────────────────────────────────┐││
│  │ Middleware Layer                             │││
│  │ - Authentication (JWT)                      │││
│  │ - Authorization (Role-based)                │││
│  │ - Error Handling                            │││
│  │ - Logging                                   │││
│  │ - Request Validation                        │││
│  └──────────────────────────────────────────────┘││
│                      │                           ││
│                      ▼                           ││
│  ┌──────────────────────────────────────────────┐││
│  │ Data Layer                                   │││
│  │ - Mongoose Models                           │││
│  │ - User, Project, Requirement, TestCase      │││
│  │ - ExportHistory                             │││
│  └──────────────────────────────────────────────┘││
└───────┬──────────────────────────────────────────┘│
        │                                           │
        └───────────────────────────────────────────┘
                      │
        ┌─────────────┼──────────────┐
        │             │              │
        ▼             ▼              ▼
    ┌────────┐  ┌──────────┐  ┌────────────┐
    │MongoDB │  │OpenAI    │  │File System │
    │Database│  │API       │  │(Uploads)   │
    └────────┘  └──────────┘  └────────────┘
```

## Layered Architecture

### 1. **Presentation Layer (Frontend)**

**Location**: `frontend/src/`

**Components**:
- **Pages**: Authentication, Dashboard, Test Case Generation, History, Settings
- **Components**: Reusable UI components (Layout, Forms, Tables, Cards)
- **Services**: API client, HTTP interceptors
- **State Management**: Zustand stores for Auth, Projects, Test Cases
- **Styles**: Tailwind CSS with global utility classes

**Technology**:
- React 18 + React Router
- Vite (build tool)
- Tailwind CSS
- Zustand (state management)

### 2. **API Layer (Backend Routes)**

**Location**: `backend/src/routes/`

**Routes**:
- `authRoutes.js` - Authentication endpoints
- `projectRoutes.js` - Project management
- `testCaseRoutes.js` - Test case operations

**Characteristics**:
- RESTful API design
- Request validation
- Authentication middleware
- Error handling

### 3. **Controller Layer**

**Location**: `backend/src/controllers/`

**Responsibilities**:
- Receive HTTP requests
- Extract and validate request data
- Call appropriate services
- Format and send responses
- Handle errors

**Controllers**:
- `AuthController` - User registration, login, profile
- `ProjectController` - CRUD operations for projects
- `TestCaseController` - Generate, retrieve, update test cases

### 4. **Service Layer**

**Location**: `backend/src/services/`

**Responsibilities**:
- Business logic implementation
- Data processing and transformation
- Integration with external APIs
- Database queries (through models)
- Error handling and logging

**Services**:
- `AuthService` - Authentication, password hashing
- `ProjectService` - Project management logic
- `TestCaseService` - Test case generation and management
- `AIService` - OpenAI API integration
- `ExportService` (future) - Export functionality

### 5. **Data Layer (Models)**

**Location**: `backend/src/models/`

**Models**:
- `User.js` - User schema
- `Project.js` - Project schema
- `Requirement.js` - Requirement schema
- `TestCase.js` - Test case schema
- `ExportHistory.js` - Export tracking

**Characteristics**:
- Mongoose schemas with validation
- Indexing for performance
- Virtual fields for computed properties
- Pre/post hooks for data transformation

### 6. **Middleware Layer**

**Location**: `backend/src/middleware/`

**Middleware**:
- `auth.js` - JWT authentication and authorization
- `errorHandler.js` - Global error handling
- `validation.js` (future) - Request validation
- `logging.js` (future) - Request/response logging

### 7. **Utility & Configuration**

**Location**: `backend/src/config/`, `backend/src/utils/`

**Utilities**:
- `database.js` - MongoDB connection
- `constants.js` - Application constants
- `jwt.js` - JWT token generation/verification
- `logger.js` - Logging utility
- `prompts.js` - AI prompt templates

## Data Flow

### User Registration Flow

```
1. User fills registration form (Frontend)
   │
2. Frontend sends POST /auth/register
   │
3. Backend:
   ├─ Validate input (Controller)
   ├─ Check email uniqueness (Service)
   ├─ Hash password (Service)
   ├─ Create user document (Model)
   ├─ Generate JWT token
   └─ Return user + token
   │
4. Frontend:
   ├─ Store token in localStorage
   ├─ Update Auth store
   └─ Redirect to dashboard
```

### Test Case Generation Flow

```
1. User clicks "Generate Test Cases" (Frontend)
   │
2. Frontend sends POST /test-cases/generate
   ├─ projectId
   └─ requirementId
   │
3. Backend:
   ├─ Verify authentication (Middleware)
   ├─ Validate input (Controller)
   ├─ Fetch requirement from DB (Service)
   ├─ Call OpenAI API (AIService)
   │  ├─ Send optimized prompt
   │  └─ Receive generated test cases
   ├─ Parse AI response (AIService)
   ├─ Detect duplicates (AIService)
   ├─ Save to database (Service)
   ├─ Update project statistics
   └─ Return generated test cases
   │
4. Frontend:
   ├─ Display generated test cases
   ├─ Show success notification
   └─ Update test case list
```

## Security Architecture

### Authentication
```
1. User submits credentials
2. Password verified against hash
3. JWT token generated with expiry
4. Token sent to client
5. Client includes token in Authorization header
6. Server verifies token signature
7. Extract user info from token payload
8. Process request in authenticated context
```

### Authorization
```
1. Extract user role from token
2. Check if role is allowed for endpoint
3. Verify user owns the resource
4. Allow or deny access
```

### Data Security
```
- Passwords: bcryptjs hashing
- Sensitive data: Never exposed in responses
- API Keys: Environment variables only
- CORS: Restricted to frontend domain
```

## Performance Optimization

### Database
- **Indexing**: Multi-field indexes on frequently queried combinations
- **Query Optimization**: Limit fields returned, pagination
- **Caching**: Future enhancement for expensive queries

### Frontend
- **Code Splitting**: Routes split for lazy loading
- **Asset Optimization**: Tailwind CSS purging
- **API Caching**: Axios request deduplication

### Backend
- **Connection Pooling**: Mongoose connection pool
- **Rate Limiting**: Future enhancement
- **Logging**: Only in development/error scenarios

## Scalability Considerations

### Horizontal Scaling
- Stateless API design
- JWT for distributed authentication
- MongoDB replica sets for data replication
- Load balancer distribution

### Vertical Scaling
- Connection pooling optimization
- Query optimization
- Caching strategies
- Resource monitoring

## Error Handling Strategy

```
Frontend
├─ Validation errors (client-side)
├─ Network errors
└─ API error responses

Backend
├─ Controller: Basic input validation
├─ Service: Business logic validation
├─ Middleware: Authentication/Authorization
├─ Global Error Handler: Format and log errors
└─ Return: Consistent error format
```

## Future Architecture Enhancements

1. **Caching Layer**:
   - Redis for session/data caching
   - Query result caching

2. **Message Queue**:
   - Background job processing
   - Async test case generation

3. **File Storage**:
   - S3 or similar for file uploads
   - CDN for static assets

4. **Monitoring & Analytics**:
   - Prometheus for metrics
   - ELK stack for logging
   - Sentry for error tracking

5. **API Gateway**:
   - Request routing
   - Rate limiting
   - API versioning

## Technology Justifications

### Why Node.js + Express?
- Fast, lightweight, event-driven
- Excellent for I/O-heavy operations
- Large ecosystem and community
- JavaScript across full stack

### Why MongoDB?
- Flexible schema for varied requirements
- Horizontal scaling with sharding
- Rich query capabilities
- Good for document-oriented data

### Why React?
- Component-based architecture
- Virtual DOM for performance
- Large ecosystem (React Router, Zustand)
- Developer experience and tooling

### Why Tailwind CSS?
- Utility-first approach
- Consistent design system
- Rapid UI development
- Small production bundle

## Deployment Architecture

```
┌─────────────────────────────────────────┐
│           Production Environment        │
├─────────────────────────────────────────┤
│                                         │
│  ┌─────────────────────────────────┐   │
│  │      Load Balancer (Nginx)      │   │
│  └─────────────────────────────────┘   │
│            │                  │         │
│    ┌───────┴────┐     ┌──────┴─────┐  │
│    ▼            ▼     ▼             ▼  │
│  ┌────────┐  ┌────────┐  ┌────────┐   │
│  │Backend │  │Backend │  │Backend │   │
│  │Server  │  │Server  │  │Server  │   │
│  │(Node)  │  │(Node)  │  │(Node)  │   │
│  └────────┘  └────────┘  └────────┘   │
│       │          │          │          │
│       └──────────┼──────────┘          │
│                  │                     │
│            ┌─────▼──────┐              │
│            │  MongoDB   │              │
│            │  Cluster   │              │
│            └────────────┘              │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │  CDN (Frontend Static Assets)   │   │
│  └─────────────────────────────────┘   │
│                                         │
└─────────────────────────────────────────┘
```

---

For more details, see:
- [API Documentation](./API_DOCUMENTATION.md)
- [Database Schema](./DATABASE_SCHEMA.md)
- [Setup Guide](./SETUP_GUIDE.md)

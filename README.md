# AI Test Case Generator

An intelligent, modern web application that automatically generates professional QA test cases from various sources including Jira user stories, requirement documents, plain text, and API specifications.

## Features

### Core Features
- ✨ **Automatic Test Case Generation** - Generate test cases from requirements in seconds
- 📝 **Multiple Input Formats** - Support for Jira, PDF, DOC, TXT, and plain text
- 🤖 **AI-Powered** - Uses OpenAI GPT-4 for intelligent test case generation
- 🔐 **Secure Authentication** - JWT-based authentication with role-based access control
- 📊 **Dashboard** - Real-time project overview and statistics
- 💾 **Export Options** - Export test cases in Excel, CSV, PDF, and JSON formats
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- 🌙 **Dark Mode** - Built-in dark mode support

### Advanced Features
- 🎯 **Smart Requirement Analysis** - Automatically identifies user roles, business rules, and validations
- 🔄 **Duplicate Detection** - AI-powered duplicate test case detection and removal
- ⚠️ **Risk Analysis** - Highlights high-risk areas and missing validations
- 💡 **AI Suggestions** - Smart suggestions for edge cases and missing scenarios
- 🔗 **API Testing** - Advanced support for API test case generation with method, headers, and response validation
- 📚 **History Tracking** - Complete export and generation history

## Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **React Router** - Navigation
- **Axios** - HTTP client
- **Lucide React** - Icons
- **React Toastify** - Notifications

### Backend
- **Node.js + Express** - Server and API
- **MongoDB** - Database
- **JWT** - Authentication
- **OpenAI API** - AI test case generation
- **Bcryptjs** - Password hashing
- **Mongoose** - ODM for MongoDB

### DevOps & Tools
- **Docker** - Containerization (optional)
- **Environment Variables** - Configuration management

## Project Structure

```
ai-test-case-generator/
├── backend/
│   ├── src/
│   │   ├── config/          # Configuration files
│   │   ├── controllers/      # Route controllers
│   │   ├── middleware/       # Express middleware
│   │   ├── models/           # Mongoose schemas
│   │   ├── routes/           # API routes
│   │   ├── services/         # Business logic
│   │   ├── utils/            # Utility functions
│   │   ├── prompts/          # AI prompts
│   │   └── index.js          # Server entry point
│   ├── package.json
│   ├── .env.example
│   └── README.md
├── frontend/
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   ├── pages/            # Page components
│   │   ├── services/         # API clients and state
│   │   ├── styles/           # Global styles
│   │   ├── utils/            # Utility functions
│   │   ├── App.jsx           # Main app component
│   │   └── main.jsx          # Entry point
│   ├── package.json
│   ├── .env.example
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── index.html
└── docs/
    ├── API_DOCUMENTATION.md
    ├── DATABASE_SCHEMA.md
    ├── ARCHITECTURE.md
    └── SETUP_GUIDE.md
```

## Installation

### Prerequisites
- Node.js 18+ and npm
- MongoDB 6+
- OpenAI API Key

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your configurations:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-test-case-generator
JWT_SECRET=your-secret-key
OPENAI_API_KEY=sk-your-key
```

5. Start the server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile

### Projects
- `POST /api/projects` - Create project
- `GET /api/projects` - List all projects
- `GET /api/projects/:projectId` - Get project details
- `PUT /api/projects/:projectId` - Update project
- `DELETE /api/projects/:projectId` - Delete project

### Test Cases
- `POST /api/test-cases/generate` - Generate test cases
- `GET /api/test-cases/:projectId` - List test cases
- `PUT /api/test-cases/:testCaseId` - Update test case
- `DELETE /api/test-cases/:testCaseId` - Delete test case

## Database Schema

### Collections

#### Users
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (user|manager|admin),
  avatar: String,
  isActive: Boolean,
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

#### Projects
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  name: String,
  description: String,
  status: String (active|archived|completed),
  totalRequirements: Number,
  totalTestCases: Number,
  testCasesByPriority: {
    critical: Number,
    high: Number,
    medium: Number,
    low: Number
  },
  members: Array,
  settings: Object,
  createdAt: Date,
  updatedAt: Date
}
```

#### Requirements
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  projectId: ObjectId,
  title: String,
  description: String,
  type: String,
  source: String (manual|jira|file_upload),
  acceptanceCriteria: Array,
  analysisResult: Object,
  status: String,
  createdAt: Date,
  updatedAt: Date
}
```

#### TestCases
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  projectId: ObjectId,
  requirementId: ObjectId,
  testCaseId: String (unique),
  title: String,
  module: String,
  type: String,
  scenarioType: String,
  priority: String,
  preconditions: Array,
  steps: Array,
  expectedResult: String,
  testData: String,
  apiDetails: Object,
  tags: Array,
  status: String,
  isDuplicate: Boolean,
  generatedBy: Object,
  createdAt: Date,
  updatedAt: Date
}
```

## Usage

### Generate Test Cases

1. **Login** to your account
2. **Create a Project** from the dashboard
3. **Add Requirements** by:
   - Pasting plain text
   - Uploading a PDF/DOC/TXT file
   - Pasting a Jira story
   - Adding API specification
4. **Generate Test Cases** - The AI will automatically generate comprehensive test cases
5. **Review and Export** - Review generated test cases and export in your preferred format

### Test Case Fields Generated

- **Test Case ID** - Unique identifier
- **Title** - Descriptive test case title
- **Module** - Module/feature being tested
- **Type** - Test type (Functional, API, Integration, etc.)
- **Scenario Type** - Positive, Negative, Edge Case, etc.
- **Priority** - Critical, High, Medium, Low
- **Preconditions** - Setup requirements
- **Steps** - Detailed test steps
- **Test Data** - Specific data values
- **Expected Result** - Expected outcome
- **API Details** - HTTP method, endpoint, headers, request/response (for API tests)

## AI Prompt Engineering

The application includes optimized prompts for:

- **Functional Testing** - Comprehensive functional test cases
- **API Testing** - API endpoint validation and testing
- **Edge Cases** - Boundary value analysis
- **Security Testing** - Authorization and security scenarios
- **E2E Testing** - End-to-end workflow testing

## Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/ai-test-case-generator
JWT_SECRET=your-secret-key
OPENAI_API_KEY=sk-your-key
OPENAI_MODEL=gpt-4
CORS_ORIGIN=http://localhost:3000
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=AI Test Case Generator
```

## Running with Docker (Optional)

```bash
docker-compose up
```

## Development Guide

### Adding New Features

1. **Backend**:
   - Add model in `src/models/`
   - Create service in `src/services/`
   - Create controller in `src/controllers/`
   - Add routes in `src/routes/`

2. **Frontend**:
   - Create component in `src/components/`
   - Create page in `src/pages/`
   - Add API client in `src/services/api.js`
   - Update store in `src/services/store.js`

## Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Roadmap

- [ ] Swagger/OpenAPI parsing
- [ ] Jira integration
- [ ] Test case editing UI
- [ ] CI/CD integration
- [ ] Performance testing automation
- [ ] Visual test recording
- [ ] Team collaboration features
- [ ] Advanced analytics and reporting

## License

This project is licensed under the MIT License.

## Support

For support, email support@aitestcasegenerator.com or create an issue on GitHub.

## Acknowledgments

- OpenAI for GPT-4 API
- React and the JavaScript community
- Tailwind CSS for styling framework

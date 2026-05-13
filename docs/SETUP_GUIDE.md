# Setup Guide

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v6 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **OpenAI API Key** - [Get from OpenAI](https://platform.openai.com/api-keys)
- **Git** - [Download](https://git-scm.com/)
- **VS Code** (optional but recommended) - [Download](https://code.visualstudio.com/)

## Step 1: Clone the Repository

```bash
git clone <repository-url>
cd ai-test-case-generator
```

## Step 2: Setup Backend

### 2.1 Install Dependencies

```bash
cd backend
npm install
```

### 2.2 Configure Environment Variables

```bash
cp .env.example .env
```

Edit `.env` and update the following variables:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/ai-test-case-generator

# JWT
JWT_SECRET=your-super-secret-key-change-this-in-production
JWT_EXPIRY=7d

# OpenAI
OPENAI_API_KEY=sk-your-actual-openai-api-key
OPENAI_MODEL=gpt-4

# CORS
CORS_ORIGIN=http://localhost:3000
```

### 2.3 Start MongoDB

**On Windows:**
```bash
mongod
```

**On macOS (if installed via Homebrew):**
```bash
brew services start mongodb-community
```

**On Linux:**
```bash
sudo systemctl start mongod
```

### 2.4 Start Backend Server

```bash
npm run dev
```

You should see:
```
Server started on port 5000
Environment: development
```

## Step 3: Setup Frontend

### 3.1 Install Dependencies

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
```

### 3.2 Configure Environment Variables

```bash
cp .env.example .env
```

The default values should work for local development:

```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=AI Test Case Generator
```

### 3.3 Start Frontend Development Server

```bash
npm run dev
```

You should see output like:
```
VITE v4.4.9  ready in 123 ms

➜  Local:   http://localhost:3000/
```

## Step 4: Access the Application

1. Open your browser and navigate to `http://localhost:3000`
2. You'll be redirected to the login page
3. Click "Create one" to register a new account
4. Fill in your details and create an account
5. After registration, you'll be logged in and redirected to the dashboard

## Step 5: First Run - Create a Test Project

1. On the dashboard, click "New Project"
2. Enter project name: "Sample Project"
3. Add a description: "Testing the AI Test Case Generator"
4. Click "Create Project"
5. You should see the project in your dashboard

## Troubleshooting

### Backend Issues

#### Port 5000 Already in Use
```bash
# On Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# On macOS/Linux
lsof -i :5000
kill -9 <PID>
```

#### MongoDB Connection Error
- Ensure MongoDB is running
- Check `MONGODB_URI` in `.env`
- Try connecting directly: `mongosh`

#### OpenAI API Key Error
- Verify your API key is correct
- Check your OpenAI account has credits
- Ensure the key starts with `sk-`

### Frontend Issues

#### Port 3000 Already in Use
```bash
# On Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# On macOS/Linux
lsof -i :3000
kill -9 <PID>
```

#### API Connection Error
- Verify backend is running on port 5000
- Check `VITE_API_URL` in `.env`
- Check browser console for detailed errors

#### CORS Error
- Ensure `CORS_ORIGIN` in backend `.env` includes frontend URL
- Clear browser cache (Cmd+Shift+Del / Ctrl+Shift+Del)

## Development Workflow

### Making Changes

**Backend Changes:**
1. Edit files in `backend/src/`
2. Backend auto-reloads with nodemon
3. Test with API client (Postman, cURL, etc.)

**Frontend Changes:**
1. Edit files in `frontend/src/`
2. Frontend hot-reloads automatically
3. Refresh browser to see changes

### Debugging

**Backend Debugging:**
- Check terminal logs for errors
- Use `console.log()` statements
- Install MongoDB Compass for database inspection

**Frontend Debugging:**
- Open browser DevTools (F12)
- Check Network tab for API calls
- Check Console tab for JavaScript errors

## Production Setup

### Build Frontend

```bash
cd frontend
npm run build
```

This creates an optimized production build in `frontend/dist/`.

### Prepare Backend for Production

1. Update `.env`:
```env
NODE_ENV=production
MONGODB_URI=your-production-mongodb-uri
JWT_SECRET=your-production-secret-key
OPENAI_API_KEY=your-production-api-key
```

2. Start server:
```bash
npm start
```

### Deploy Options

- **Frontend**: Vercel, Netlify, GitHub Pages
- **Backend**: Heroku, Railway, DigitalOcean, AWS
- **Database**: MongoDB Atlas, AWS, Azure CosmosDB

## Docker Setup (Optional)

### Build Docker Images

```bash
# Backend
cd backend
docker build -t ai-test-case-gen-backend .

# Frontend
cd frontend
docker build -t ai-test-case-gen-frontend .
```

### Run with Docker Compose

```bash
docker-compose up
```

## Next Steps

1. **Explore Features**:
   - Create a project
   - Add requirements
   - Generate test cases
   - Export test cases

2. **Read Documentation**:
   - [API Documentation](./API_DOCUMENTATION.md)
   - [Database Schema](./DATABASE_SCHEMA.md)
   - [Architecture](./ARCHITECTURE.md)

3. **Contribute**:
   - Fork the repository
   - Create a feature branch
   - Submit a pull request

## Getting Help

- Check [GitHub Issues](https://github.com/your-repo/issues)
- Email: support@aitestcasegenerator.com
- Documentation: [README.md](../README.md)

## Quick Reference

| Task | Command |
|------|---------|
| Install dependencies | `npm install` |
| Start dev server | `npm run dev` |
| Build for production | `npm run build` |
| Run tests | `npm test` |
| Lint code | `npm run lint` |
| Format code | `npm run format` |

## Environment Setup Checklist

- [ ] Node.js v18+ installed
- [ ] MongoDB installed and running
- [ ] OpenAI API key obtained
- [ ] Backend `.env` configured
- [ ] Frontend `.env` configured
- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Can access http://localhost:3000
- [ ] Can register/login successfully
- [ ] MongoDB connection working

---

Happy coding! 🚀

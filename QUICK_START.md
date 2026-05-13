# Quick Start Guide - AI Test Case Generator

## 🚀 Get Started in 5 Minutes

### Prerequisites Checklist
- ✅ Node.js v18+ installed
- ✅ MongoDB v6+ running locally or have MongoDB Atlas connection
- ✅ OpenAI API key
- ✅ This repository cloned

---

## Backend Setup

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env
```

Edit `.env` with your values:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-test-case-generator
JWT_SECRET=change-me-to-a-random-string
OPENAI_API_KEY=sk-your-actual-key
```

### 3. Start Backend
```bash
npm run dev
```

Expected output:
```
Server started on port 5000
MongoDB Connected: localhost
```

---

## Frontend Setup

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env
```

Default values work for local dev - no changes needed!

### 3. Start Frontend
```bash
npm run dev
```

Expected output:
```
VITE v4.4.9  ready in XXX ms
➜ Local: http://localhost:3000/
```

---

## Access the Application

1. **Open browser**: http://localhost:3000
2. **Create account**: Click "Create one" link
3. **Fill in details**: Name, email, password
4. **Login**: Use your credentials
5. **Create project**: Click "New Project" button
6. **Generate test cases**: (Feature in development)

---

## Project Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/projects` | Create project |
| GET | `/api/projects` | List projects |
| POST | `/api/test-cases/generate` | Generate test cases |

---

## Troubleshooting

### Backend won't start
```bash
# Check if port 5000 is in use
lsof -i :5000
# Kill the process if needed
kill -9 <PID>
```

### MongoDB connection error
```bash
# Check if MongoDB is running
mongosh
# If not running, start it
mongod
```

### Frontend shows blank page
- Check browser console (F12) for errors
- Verify `VITE_API_URL` in `.env`
- Hard refresh (Ctrl+Shift+R / Cmd+Shift+R)

### API returns 401 Unauthorized
- Make sure you're logged in
- Check if token is stored in localStorage
- Try registering a new account

---

## Development Commands

### Backend
```bash
npm run dev      # Start development server
npm test         # Run tests
npm run lint     # Lint code
```

### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Lint code
```

---

## API Quick Reference

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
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
    "description": "Test project"
  }'
```

---

## File Structure at a Glance

```
ai-test-case-generator/
├── backend/
│   ├── src/
│   │   ├── index.js (main server)
│   │   ├── config/ (database, constants)
│   │   ├── controllers/ (route handlers)
│   │   ├── services/ (business logic)
│   │   ├── models/ (MongoDB schemas)
│   │   ├── routes/ (API endpoints)
│   │   └── middleware/ (auth, errors)
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── main.jsx (entry point)
│   │   ├── App.jsx (routing)
│   │   ├── pages/ (page components)
│   │   ├── components/ (UI components)
│   │   ├── services/ (API client, state)
│   │   └── styles/ (CSS)
│   ├── index.html
│   └── package.json
├── docs/
│   ├── README.md (full documentation)
│   ├── API_DOCUMENTATION.md
│   ├── DATABASE_SCHEMA.md
│   ├── ARCHITECTURE.md
│   └── SETUP_GUIDE.md
└── docker-compose.yml (optional: for Docker)
```

---

## Key Files to Edit

### Backend Configuration
- **Add new API**: Edit `backend/src/routes/*.js`
- **Add new service**: Create `backend/src/services/YourService.js`
- **Add new model**: Create `backend/src/models/YourModel.js`
- **Update prompts**: Edit `backend/src/prompts/prompts.js`

### Frontend Pages
- **Add new page**: Create `frontend/src/pages/YourPage.jsx`
- **Add new component**: Create `frontend/src/components/YourComponent.jsx`
- **Update API calls**: Edit `frontend/src/services/api.js`
- **Update state**: Edit `frontend/src/services/store.js`

---

## Environment Variables

### Backend (.env)
```
PORT                  = Server port
NODE_ENV              = development|production
MONGODB_URI           = Database connection string
JWT_SECRET            = Token signing secret
OPENAI_API_KEY        = OpenAI API key
OPENAI_MODEL          = gpt-4|gpt-3.5-turbo
CORS_ORIGIN           = Allowed frontend URL
```

### Frontend (.env)
```
VITE_API_URL          = Backend API URL
VITE_APP_NAME         = Application name
```

---

## Next Steps

1. ✅ **Get backend running**: npm install → npm run dev
2. ✅ **Get frontend running**: npm install → npm run dev
3. ✅ **Create test account**: Register in the UI
4. ✅ **Create test project**: Click "New Project"
5. 🔄 **Next feature**: Requirement input module
6. 🔄 **Then**: Test case generation UI
7. 🔄 **Export**: Test case export functionality

---

## Useful Resources

- [Full README](./README.md)
- [API Documentation](./docs/API_DOCUMENTATION.md)
- [Database Schema](./docs/DATABASE_SCHEMA.md)
- [Architecture Guide](./docs/ARCHITECTURE.md)
- [Setup Guide](./docs/SETUP_GUIDE.md)

---

## Support

- Check logs in terminal
- Review [SETUP_GUIDE.md](./docs/SETUP_GUIDE.md) troubleshooting section
- Check API responses for error details
- Review MongoDB Atlas UI for database issues

---

**Happy coding!** 🎉

For detailed documentation, see [README.md](./README.md)

# Quick Start Guide

## Prerequisites

- Node.js 18+ installed
- MongoDB running locally (or MongoDB Atlas connection string)
- npm or yarn package manager

## Setup & Run Instructions

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file (copy and edit as needed)
# Create backend/.env with:
PORT=5000
MONGO_URI=mongodb://localhost:27017/smart-notice-board
JWT_SECRET=your-secret-key-here-change-in-production
NODE_ENV=development

# Seed the database (creates admin user and sample notices)
npm run seed

# Start the backend server
npm run dev
```

Backend will run on `http://localhost:5000`

### 2. Frontend Setup

```bash
# Open a new terminal, navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create .env file (optional - defaults to localhost:5000)
# Create frontend/.env with:
VITE_API_URL=http://localhost:5000/api

# Start the frontend development server
npm run dev
```

Frontend will run on `http://localhost:5173`

## Access the Application

- **Home Page (Public):** http://localhost:5173/
- **Admin Login:** http://localhost:5173/admin/login
  - Email: `admin@local`
  - Password: `password123`
- **Admin Dashboard:** http://localhost:5173/admin/dashboard (requires login)

## Quick Commands Summary

### Backend
```bash
cd backend
npm install          # First time only
npm run seed         # First time only (or to reset data)
npm run dev          # Start development server
npm start            # Start production server
```

### Frontend
```bash
cd frontend
npm install          # First time only
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
```

## Troubleshooting

### Backend Issues

**MongoDB Connection Error:**
- Ensure MongoDB is running: `mongod` or check MongoDB service
- Verify `MONGO_URI` in `backend/.env` is correct
- For MongoDB Atlas, use connection string format: `mongodb+srv://user:pass@cluster.mongodb.net/dbname`

**Port Already in Use:**
- Change `PORT` in `backend/.env` to a different port (e.g., 5001)
- Update `VITE_API_URL` in `frontend/.env` accordingly

### Frontend Issues

**API Connection Error:**
- Verify backend is running on port 5000
- Check `VITE_API_URL` in `frontend/.env`
- Check browser console for CORS errors

**Module Not Found:**
- Run `npm install` in frontend directory
- Delete `node_modules` and `package-lock.json`, then `npm install` again

## Development Workflow

1. **Start MongoDB** (if using local MongoDB)
2. **Start Backend:**
   ```bash
   cd backend
   npm run dev
   ```
3. **Start Frontend** (in a new terminal):
   ```bash
   cd frontend
   npm run dev
   ```
4. **Open Browser:** Navigate to `http://localhost:5173`

## Production Build

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
# Serve the dist/ folder with a static server
npm run preview  # Or use nginx, Apache, etc.
```

## Default Credentials

After running `npm run seed` in backend:
- **Email:** admin@local
- **Password:** password123

**⚠️ Change these in production!**


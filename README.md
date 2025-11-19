# Smart Notice Board - MERN Stack

A text-only notice board application built with MongoDB, Express, React, and Node.js.

## Project Structure

```
smart-notice-board/
├── backend/          # Express API server
└── frontend/         # React (Vite) application
```

## Prerequisites

- Node.js 18+ installed
- MongoDB installed and running (or MongoDB Atlas connection string)

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/smart-notice-board
   JWT_SECRET=your-secret-key-here
   NODE_ENV=development
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

   The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Initialize Tailwind CSS (if not already configured):
   ```bash
   npx tailwindcss init -p
   ```

4. Install shadcn/ui components (optional, as needed):
   ```bash
   npx shadcn-ui@latest init
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

   The frontend will run on `http://localhost:5173` (default Vite port)

## Running Both Parts Locally

### Option 1: Separate Terminals

1. **Terminal 1 - Backend:**
   ```bash
   cd backend
   npm run dev
   ```

2. **Terminal 2 - Frontend:**
   ```bash
   cd frontend
   npm run dev
   ```

### Option 2: Production Build

1. **Build frontend:**
   ```bash
   cd frontend
   npm run build
   ```

2. **Start backend (serves frontend if configured):**
   ```bash
   cd backend
   npm start
   ```

## Available Scripts

### Backend
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server

### Frontend
- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Tech Stack

**Backend:**
- Node.js 18+
- Express.js
- Mongoose (MongoDB ODM)
- bcrypt (password hashing)
- jsonwebtoken (JWT authentication)
- dotenv (environment variables)

**Frontend:**
- React 18
- Vite (build tool)
- React Router DOM
- Axios (HTTP client)
- Tailwind CSS (styling)
- shadcn/ui (UI components)
- React Hook Form (form management)
- Day.js (date formatting)


# Task Manager

A full-stack modern task management application built with Node.js, Express, PostgreSQL, and React (Vite).

## Live Demo
- Frontend: https://task-manager-application-seven-indol.vercel.app/
- Backend API: https://task-manager-application-8h98.onrender.com

## Features
- **CRUD Operations**: Add, Edit Status, View, and Delete tasks.
- **Filtering**: View tasks filtered by status.
- **Modern UI**: Clean, minimal interface built with Tailwind CSS, supporting light and dark mode with smooth transitions.
- **Optimistic UI Updates**: Instant status changes on the frontend.
- **PostgreSQL Database**: Robust data store utilizing a connection pool.

## Folder Structure
```
/task-manager
├── /server           ← Node.js + Express JSON API
│   ├── /routes       ← Express route definitions
│   ├── /controllers  ← API endpoint logic
│   ├── /db           ← PostgreSQL connection pool
│   ├── schema.sql    ← Database table structures
│   └── index.js      ← Main entry point
└── /client           ← React Application (Vite)
    ├── /src
    │   ├── /api      ← Fetch wrappers for backend communication
    │   ├── /components ← React view components
    │   ├── App.jsx   ← Main application and state holder
    │   └── index.css ← Custom Glassmorphism design system
    └── .env.example  ← Environment variable templates
```

## Local Development Setup

### 1. Database Setup
Ensure PostgreSQL is installed and running locally, or use a cloud database (like Neon, Supabase, Render Postgres).

If local, create a database and run the schema:
```bash
# Example
createdb taskmanager
psql -d taskmanager -f server/schema.sql
```

### 2. Backend Server
Navigate to the server directory:
```bash
cd server
npm install
```

Configure environment variables:
- Copy `.env.example` to `.env`
- Update the `DB_URL` inside `.env` to point to your PostgreSQL instance.

Start development server:
```bash
npm run dev
```
The API will run on `http://localhost:5000`.

### 3. Frontend Client
Navigate to the client directory:
```bash
cd client
npm install
```

Configure environment variables:
- Copy `.env.example` to `.env`
- Update `VITE_API_BASE_URL` if your server runs on a different port.

Start development client:
```bash
npm run dev
```
The App will build and run with hot-module reloading on `http://localhost:5173`.

## Assumptions & Trade-offs
- **Authentication**: No user authentication or active token management currently implemented. The `users` table exists in the schema to outline future capabilities.
- **Migrations**: We omitted complex database migration libraries (Prisma, Knex) to keep the repository lightweight resulting in a setup-defined `schema.sql`.
- **Pagination**: Basic `?page` and `?limit` query params are supported on the backend but not wired to the frontend UI.

## Deployment Guide

### Backend (Railway / Render)
1. Fork or push this repository to GitHub.
2. Sign into **Render** or **Railway**.
3. Create a **Web Service**, point it to this repository, and set the Root Directory to `server`.
4. Add the necessary Environment Variables: `DB_URL` (preferably using an add-on Postgres DB from the service) and `PORT`.
5. Start command should be `npm start` (Make sure to add `"start": "node index.js"` if it hasn't been added already).

### Frontend (Vercel / Netlify)
1. Sign into **Vercel** or **Netlify**.
2. Create a new site from your GitHub repository.
3. Set the Root Directory to `client`.
4. Framework Preset should auto-detect as `Vite`. Build command: `npm run build`, Output directory: `dist`.
5. Add the Environment Variable `VITE_API_BASE_URL` and point it to your live backend URL from the previous step.

Enjoy managing your tasks efficiently!

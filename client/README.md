# TaskFlow — Full-Stack Task Manager

A production-ready MERN Stack Task Manager application. Users can register, log in, and manage personal tasks with full CRUD operations, JWT authentication, and a modern SaaS-style UI.

---

## Prerequisites

- **Node.js** v18+ (recommended: v20 LTS)
- **MongoDB** running locally or a MongoDB Atlas connection string
- **npm** v9+

---

## Project Structure

```
/
├── client/          # React + Vite frontend (this folder)
└── server/          # Express + MongoDB backend
```

---

## Running the Backend

```bash
cd server
npm install

# Create environment file
cp .env.example .env
# Fill in MONGODB_URI and JWT_SECRET in .env

npm run dev
# Server starts on http://localhost:5000
```

### Backend Environment Variables (`server/.env`)

| Variable         | Description                                  | Example              |
|-----------------|----------------------------------------------|----------------------|
| `PORT`          | Port the server listens on                   | `5000`               |
| `MONGODB_URI`   | MongoDB connection string                    | `mongodb://localhost:27017/taskflow` |
| `JWT_SECRET`    | Secret key for signing JWTs (keep private)   | `your-super-secret`  |
| `JWT_EXPIRES_IN`| JWT token expiry duration                    | `7d`                 |
| `CLIENT_URL`    | Frontend URL for CORS                        | `http://localhost:5173` |

---

## Running the Frontend

```bash
cd client
npm install

# Create environment file
cp .env.example .env
# Edit VITE_API_URL if your backend runs on a different port

npm run dev
# App starts on http://localhost:5173
```

### Frontend Environment Variables (`client/.env`)

| Variable        | Description                          | Example                       |
|----------------|--------------------------------------|-------------------------------|
| `VITE_API_URL` | Backend API base URL                 | `http://localhost:5000/api`   |

---

## API Overview

| Method | Endpoint              | Auth | Description                  |
|--------|-----------------------|------|------------------------------|
| POST   | `/api/auth/register`  | ❌   | Register new user             |
| POST   | `/api/auth/login`     | ❌   | Login, returns JWT            |
| GET    | `/api/auth/me`        | ✅   | Get current user profile      |
| GET    | `/api/tasks`          | ✅   | Fetch all user tasks          |
| POST   | `/api/tasks`          | ✅   | Create a new task             |
| PUT    | `/api/tasks/:id`      | ✅   | Update a task                 |
| DELETE | `/api/tasks/:id`      | ✅   | Delete a task                 |

---

## Features

- **JWT Authentication** with localStorage persistence and auto-login on refresh
- **Protected Routes** — unauthenticated users redirected to login
- **Task CRUD** — create, read, update, delete tasks
- **Status Filtering** — filter by All / Pending / In Progress / Done
- **Stats Dashboard** — live counts per status
- **Modern Dark UI** — inspired by Linear/Notion
- **Responsive** — works on mobile, tablet, and desktop
- **Loading States** — skeleton loaders during data fetch
- **Error Handling** — friendly user-facing error messages

---

## Assumptions & Known Limitations

- Tasks are fetched all at once (no pagination) — suitable for personal task counts
- The Vite dev server proxies `/api` to `localhost:5000` — for production, set `VITE_API_URL` explicitly
- No email verification on registration (as per assignment spec)

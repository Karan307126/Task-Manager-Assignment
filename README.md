# TaskFlow — Full-Stack Task Manager

A full-stack MERN Task Manager where users can register, log in, and manage their personal tasks. Built with a REST API backend and a modern React frontend featuring JWT authentication, protected routes, and a clean dark SaaS-style UI.

**Live Demo:** _coming soon_ &nbsp;|&nbsp; **Stack:** MongoDB · Express.js · React.js · Node.js

---

## Repository Structure

```
taskflow/
├── client/          # React + Vite frontend
└── server/          # Node.js + Express + MongoDB backend
```

---

## Quick Start

### 1. Clone the repo

```bash
git clone https://github.com/your-username/taskflow.git
cd taskflow
```

### 2. Set up the backend

```bash
cd server
npm install
cp .env.example .env        # fill in MONGODB_URI and JWT_SECRET
npm run dev                 # runs on http://localhost:5000
```

### 3. Set up the frontend

```bash
cd ../client
npm install
cp .env.example .env        # set VITE_API_URL=http://localhost:5000/api
npm run dev                 # runs on http://localhost:5173
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Features

- **JWT Authentication** — register, login, logout with persistent sessions
- **Task Management** — create, edit, delete, and filter tasks by status
- **Protected Routes** — unauthenticated users are redirected to login
- **Responsive UI** — works on mobile, tablet, and desktop
- **Status Tracking** — Pending · In Progress · Done with color-coded badges
- **Dashboard Stats** — live task count summary across all statuses

---

## Environment Variables

### `server/.env`

| Variable          | Description                         |
|-------------------|-------------------------------------|
| `PORT`            | Port the server listens on          |
| `MONGODB_URI`     | MongoDB connection string           |
| `JWT_SECRET`      | Secret key for signing JWTs         |
| `JWT_EXPIRES_IN`  | Token expiry (e.g. `7d`)            |
| `CLIENT_URL`      | Frontend URL for CORS               |

### `client/.env`

| Variable         | Description              |
|------------------|--------------------------|
| `VITE_API_URL`   | Backend API base URL     |

---

## Tech Stack

| Layer     | Technology                                      |
|-----------|-------------------------------------------------|
| Frontend  | React 18, React Router v6, Axios, Vite          |
| Backend   | Node.js, Express 5, Mongoose, JWT, bcryptjs     |
| Database  | MongoDB                                         |
| Styling   | CSS custom properties (no external UI library)  |

---

## Project Notes

- Tasks are scoped per user — no user can access another user's tasks
- Passwords are hashed with bcryptjs before storage
- All task routes are protected by JWT middleware
- Frontend validates forms client-side before hitting the API

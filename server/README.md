# TaskFlow — Backend

REST API for the TaskFlow task manager. Built with Node.js, Express, MongoDB, and JWT authentication.

---

## Setup

```bash
npm install
cp .env.example .env   # fill in your values
npm run dev            # development with nodemon
npm start              # production
```

Server starts on `http://localhost:5000` by default.

---

## Environment Variables

| Variable          | Description                              | Example                                   |
|-------------------|------------------------------------------|-------------------------------------------|
| `PORT`            | Port to listen on                        | `5000`                                    |
| `MONGODB_URI`     | MongoDB connection string                | `mongodb://localhost:27017/taskflow`      |
| `JWT_SECRET`      | Secret used to sign/verify JWTs          | `change-this-to-a-long-random-string`     |
| `JWT_EXPIRES_IN`  | How long tokens are valid                | `7d`                                      |
| `CLIENT_URL`      | Frontend URL (used for CORS)             | `http://localhost:5173`                   |

---

## API Endpoints

### Auth

| Method | Route                  | Auth | Body / Params                        |
|--------|------------------------|------|--------------------------------------|
| POST   | `/api/auth/register`   | —    | `{ name, email, password }`          |
| POST   | `/api/auth/login`      | —    | `{ email, password }`                |
| GET    | `/api/auth/me`         | ✅   | —                                    |

### Tasks (all protected)

| Method | Route              | Description                   |
|--------|--------------------|-------------------------------|
| GET    | `/api/tasks`       | Get all tasks for current user (supports `?status=` filter) |
| POST   | `/api/tasks`       | Create a new task             |
| PUT    | `/api/tasks/:id`   | Update a task by ID           |
| DELETE | `/api/tasks/:id`   | Delete a task by ID           |

Pass the JWT as: `Authorization: Bearer <token>`

---

## Task Fields

```json
{
  "title": "string (required, max 100)",
  "description": "string (optional, max 1000)",
  "status": "pending | in-progress | done",
  "dueDate": "ISO 8601 date string (required)"
}
```

---

## Dependencies

| Package             | Purpose                        |
|---------------------|--------------------------------|
| `express`           | Web framework                  |
| `mongoose`          | MongoDB ODM                    |
| `bcryptjs`          | Password hashing               |
| `jsonwebtoken`      | JWT sign & verify              |
| `express-validator` | Request validation             |
| `dotenv`            | Environment variable loading   |
| `cors`              | Cross-origin request handling  |
| `helmet`            | Security headers               |
| `morgan`            | HTTP request logging           |
| `nodemon`           | Dev auto-restart (devDep)      |

# TaskFlow — Frontend

React frontend for the TaskFlow task manager. Built with Vite, React Router, and Axios — no external UI library.

---

## Setup

```bash
npm install
cp .env.example .env   # set VITE_API_URL
npm run dev            # starts on http://localhost:5173
npm run build          # production build → dist/
```

Make sure the backend server is running before starting the frontend.

---

## Environment Variables

| Variable         | Description                  | Example                          |
|------------------|------------------------------|----------------------------------|
| `VITE_API_URL`   | Backend API base URL         | `http://localhost:5000/api`      |

---

## Pages

| Route         | Description                                     |
|---------------|-------------------------------------------------|
| `/login`      | Sign in with email and password                 |
| `/register`   | Create a new account                            |
| `/dashboard`  | Main task manager view (protected)              |

Unauthenticated users are redirected to `/login`. Authenticated users are redirected away from `/login` and `/register`.

---

## Key Decisions

- **JWT stored in localStorage** — read on app init, attached to every request via Axios interceptor
- **Context API** for global auth state — no Redux needed at this scale
- **Client-side filtering** — all tasks are fetched once; filter tabs work locally for snappy UX
- **CSS custom properties only** — no Tailwind or styled-components; consistent design tokens via `:root` variables

---

## Dependencies

| Package              | Purpose                          |
|----------------------|----------------------------------|
| `react` + `react-dom`| UI framework                     |
| `react-router-dom`   | Client-side routing              |
| `axios`              | HTTP client with interceptors    |
| `date-fns`           | Date formatting and parsing      |
| `lucide-react`       | Icon set                         |
| `vite`               | Build tool and dev server        |

# Project Public Policy — Advanced

This is a fresh, modernized scaffold for the **Project Public Policy** deliverable.
It is intentionally rebuilt from scratch (no original code reused), contains a React + Vite frontend and an Express backend scaffold, and **does not** include any references to prior usernames or identifiers.

## Structure

- `frontend/` — Vite + React frontend (run `npm install` then `npm run dev`)
- `backend/` — Express backend with a `/api/policies` endpoint and an `/api/export/zip` route to download the project zip.

## How to run (quick)

1. Frontend
```bash
cd frontend
npm install
npm run dev
```

2. Backend
```bash
cd backend
npm install
node index.js
# or `npm run dev` if you install nodemon
```

Open `http://localhost:5173` for the frontend and `http://localhost:3000` for backend API.

## Notes

- This project is a scaffold. You can extend it with database connections, authentication, CI/CD, or build CI scripts.
- The `/api/export/zip` endpoint creates a downloadable zip of the repository (excluding node_modules).


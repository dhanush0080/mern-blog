# MERN Blog (Dockerized, CI/CD to Render)

- `backend/`  – Express + Mongoose REST API (`/api/posts`, `/api/health`), Jest tests
- `frontend/` – React (Vite) + TanStack Query, served by nginx in Docker
- `docker-compose.yml` – frontend + backend + MongoDB
- `.github/workflows/` – backend-ci, frontend-ci, cd

## Run locally with Docker Compose
    docker compose up --build
Open http://localhost:3000 (API: http://localhost:5000/api/health)

## Run without Docker
    cd backend && npm install && cp .env.example .env && npm run dev
    cd frontend && npm install && npm run dev

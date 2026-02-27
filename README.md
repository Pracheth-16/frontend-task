# Scalable REST API with Auth, RBAC, and Frontend Test UI

This project delivers a modular backend-first architecture with a basic frontend client for API testing.

## Stack
- Backend: Node.js, Express, Postgres, JWT, Zod, Swagger
- Frontend: React + Vite
- Security: bcrypt hashing, bearer token auth, role-based middleware, validation, helmet, CORS, rate limiting

## Project Structure
- `backend/` - REST API (versioned routes at `/api/v1`)
- `frontend/` - UI for registration/login + task CRUD
- `docs/postman_collection.json` - Postman collection
- `docker-compose.yml` - Postgres service for local development

## Features Implemented
- User registration/login with password hashing and JWT issuance
- Role-based access control (`user` vs `admin`)
- CRUD APIs for `tasks`
- API versioning (`/api/v1`), centralized error handling, schema validation
- Swagger docs (`/api-docs`) and Postman collection
- Postgres schema + migration + seed script
- Frontend auth and protected dashboard with task operations

## Backend Setup
1. `cd backend`
2. `cp .env.example .env`
3. Install dependencies: `npm install`
4. Start Postgres (recommended): `docker compose up -d` (from repo root)
5. Run migrations: `npm run migrate`
6. Seed admin user: `npm run seed`
7. Start server: `npm run dev`

Backend runs at `http://localhost:5050`.
- Health check: `GET /health`
- Swagger: `http://localhost:5000/api-docs`

### Default Seed Admin
- Email: `admin@example.com`
- Password: `Admin@12345`

## Frontend Setup
1. `cd frontend`
2. `cp .env.example .env`
3. Install dependencies: `npm install`
4. Run: `npm run dev`

Frontend runs at `http://localhost:5173`.

## API Endpoints (v1)
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/tasks` (auth)
- `POST /api/v1/tasks` (auth)
- `GET /api/v1/tasks/:id` (auth + owner/admin)
- `PATCH /api/v1/tasks/:id` (auth + owner/admin)
- `DELETE /api/v1/tasks/:id` (auth + owner/admin)
- `GET /api/v1/users` (admin only)

## Security Notes
- Passwords hashed using bcrypt (`12` rounds)
- JWT signed with server secret and expiry
- Bearer token required for protected APIs
- Zod validation for payload/params
- Helmet security headers and API rate limiting

## Scalability Notes
Current design is monolithic but modularized by domain (`controllers`, `services`, `models`, `middlewares`) for clean evolution.

Recommended scale-up path:
1. Extract auth and task modules into independently deployable services.
2. Introduce Redis for caching frequent reads and token/session controls.
3. Add asynchronous processing via a queue for heavy workloads.
4. Place API behind a load balancer and run multiple backend replicas.
5. Add centralized logging/metrics (e.g., OpenTelemetry + ELK/Grafana).

## 3-Day Execution Plan
1. Day 1: finalize backend APIs + DB + auth + docs.
2. Day 2: integrate frontend and complete end-to-end tests.
3. Day 3: harden security, add deploy assets, and prepare demo/readme.


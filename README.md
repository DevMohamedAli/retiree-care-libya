# Retirees and Seniors Care Club - Libya

An Arabic (RTL) website concept for a club that serves retirees and older people in Libya: home care and companionship, social services, a club house with daily programmes, and an interest/membership sign-up form whose submissions are stored in PostgreSQL and reviewed through a small admin API.

**Status:** concept / prototype. The front end and the API run locally; a test membership-interest submission was stored in PostgreSQL.

![Home](docs/screenshots/desktop-01.png)

## What was seen working locally

- Responsive one-page site with hero, "about us", services, club spaces (photo gallery of the premises), how the service works, and a membership section.
- Interest form with full name, age, residence, phone, bank name, nationality, optional notes and a consent checkbox, with client-side validation; submitting it shows a confirmation and stores the request through the API in PostgreSQL.
- Mobile layout.

## In the code (not verified here)

- Express + TypeScript API: `POST /api/memberships` with Zod validation (verified), admin endpoints to list requests and change their status behind an `ADMIN_API_KEY`, `/health` and readiness checks.
- PostgreSQL schema in `backend/sql/001_init.sql`, Helmet, CORS, rate limiting and request-size limits.
- Docker Compose for PostgreSQL + API + front end (`docker-compose.yml`, `docker-compose.prod.yml`).

## Stack

React, TypeScript, Vite, Tailwind CSS; Express, TypeScript, Zod, PostgreSQL; Docker.

## Run locally

```bash
# with Docker
docker compose up --build          # site http://localhost:8080, API http://localhost:4000/health

# or manually
cd backend  && cp .env.example .env && npm install && npm run db:migrate && npm run dev
cd frontend && cp .env.example .env && npm install && npm run dev   # http://localhost:5173
```

Change `ADMIN_API_KEY` and the database password before any real deployment.

## Screenshots

| | |
|---|---|
| ![Home](docs/screenshots/desktop-01.png) | ![About](docs/screenshots/desktop-02.png) |
| ![Services](docs/screenshots/desktop-03.png) | ![Club spaces](docs/screenshots/desktop-04.png) |
| ![Membership form](docs/screenshots/desktop-05.png) | ![Form submitted](docs/screenshots/desktop-06.png) |

Mobile views: `docs/screenshots/mobile-01.png` ... `mobile-05.png`.

## Full documentation

The earlier, longer README (setup details, notes and reference) is kept in [README.details.md](README.details.md).

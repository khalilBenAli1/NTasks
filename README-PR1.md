# NTasks – PR #1 (Split layout): backend + frontend + bot

This PR resets the project into a **clear split structure** (no Nx), so each app is independent:
```
NTasks/
├─ backend/      # NestJS API (TypeORM, Postgres, Redis)
├─ bot/          # Microsoft Teams Bot (Bot Framework)
├─ frontend/     # React + Vite web app
├─ infra/        # docker-compose for Postgres + Redis
└─ .github/      # CI
```

- **Package manager:** npm (with npm workspaces for convenience)
- **DB:** Postgres (`ntasksDB`) + Redis via `infra/docker/docker-compose.yml`
- **Envs:** `.env.example` files exist but values are **empty**. Fill locally.

## Quick start

```bash
# 1) Start infra
docker compose -f infra/docker/docker-compose.yml up -d

# 2) Install deps (root will install workspaces)
npm i

# 3) API (dev)
npm run dev -w backend

# 4) Bot (dev) — requires MICROSOFT_APP_ID/PASSWORD in bot/.env
npm run dev -w bot

# 5) Web (dev)
npm run dev -w frontend
```

## Backend (NestJS)

- Minimal modules: `integrations` (Microsoft OAuth entry), `webhooks` (Teams webhook placeholder)
- TypeORM `DataSource` configured via envs (no secrets committed)
- **No migrations included yet** — will come in PR #2

## Bot (Teams)
- Bot Framework `CloudAdapter` + Restify hello-world
- Point your Bot messaging endpoint to `https://<ngrok>.ngrok.io/api/messages`

## Frontend (Vite React)
- Simple `/setup` route placeholder (wired in PR #2)

## CI
- GitHub Actions workflow builds each workspace (backend, bot, frontend)

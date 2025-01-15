# Personal Finance Dashboard

Full-stack personal finance application featuring a Laravel 11 REST API and a Vue 3 + Vite single-page app. The system covers authentication, budgeting, transactions, goals, and reporting with polished UI/UX including dark mode, notifications, and responsive layouts.

## Stack & Architecture

| Layer      | Tech                                       |
| ---------- | ------------------------------------------ |
| Frontend   | Vue 3 (script setup), Vite, Pinia, Chart.js |
| Backend    | Laravel 11, Sanctum, Eloquent, PHPUnit      |
| Database   | SQLite (dev) / PostgreSQL or MySQL (prod)   |
| Styling    | Custom CSS, CSS variables, responsive grid  |

```
personal-finance-dashboard/
├── backend/    # Laravel API
└── frontend/   # Vue SPA
```

## Screenshots

![Dashboard](frontend/src/assets/images/screenshots/dashboard-overview.png)

![Login](frontend/src/assets/images/screenshots/login-view.png)

![Register](frontend/src/assets/images/screenshots/register-view.png)

## Features
- Token-based authentication (register, login, logout) with inline validation and toast feedback
- Dashboard analytics: balances, budgets, transactions, goals, trend charts (Chart.js)
- Budget & goal management with seed data for immediate demos
- Notification center, responsive layout, and persistent dark/light theme toggle
- RESTful API endpoints secured via Laravel Sanctum

## Quick Start

### 1. Backend (Laravel)
```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
# configure DB credentials (SQLite default available)
php artisan migrate --seed
php artisan serve
```
Default API base: `http://localhost:8000/api`

### 2. Frontend (Vue + Vite)
```bash
cd frontend
npm install
cp .env.example .env        # ensure VITE_API_BASE_URL matches the API host
npm run dev
```
SPA default URL: `http://localhost:5173/`

## Environment Variables

### Backend (.env)
| Variable | Description |
| --- | --- |
| `APP_URL` | Public URL for Sanctum & CORS |
| `DB_CONNECTION`, `DB_*` | Database configuration |
| `SANCTUM_STATEFUL_DOMAINS` | Frontend domains for auth |

### Frontend (.env)
| Variable | Default | Description |
| --- | --- | --- |
| `VITE_API_BASE_URL` | `http://localhost:8000/api` | Base URL of the Laravel API |

## Seed Data
`php artisan migrate --seed` creates:
- Demo users with access tokens
- Income & expense categories
- Current-month budgets with thresholds
- Goals (in progress & completed)
- Transactions linked to user categories

## Testing
```bash
# backend
cd backend
php artisan test

# frontend (optional additional tooling)
cd frontend
npm run build   # ensures production build passes
```

## Deployment Blueprint
1. **Backend**
   - `composer install --optimize-autoloader --no-dev`
   - Configure production `.env`
   - `php artisan migrate --force --seed`
   - Serve via PHP-FPM/Apache/Nginx (set `APP_URL`, CORS, Sanctum domains)
2. **Database**
   - Use managed PostgreSQL/MySQL (Render, Supabase, PlanetScale, etc.)
   - Update `.env` credentials
3. **Frontend**
   - `npm install && npm run build`
   - Deploy `dist/` via Vercel/Netlify or static hosting
   - Set `VITE_API_BASE_URL` to the deployed API URL
4. **Post-Deploy**
   - Smoke test auth, dashboard, CRUD flows
   - Monitor logs (`storage/logs/laravel.log`, hosting logs)

Use [`../docs/release-checklist.md`](../docs/release-checklist.md) as a final gate before releasing.

## Repository Extras
- `backend/README.md` – Backend-specific details
- `frontend/README.md` – SPA-focused notes (optional reference)
- Root `README.md` – Overall monorepo overview

## License
No explicit license provided. Treat as educational/demo material and attribute if reused.

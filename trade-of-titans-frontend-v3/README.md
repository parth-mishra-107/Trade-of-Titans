# Trade of Titans — Frontend v2

A complete React + Vite + TypeScript frontend designed for the provided FastAPI backend.

## Design direction
- Professional geopolitical / global-trade visual language
- Fun competitive "Titan" identity without making the interface look like an RPG
- Editorial landing page, globe motifs, cinematic dark dashboards, red accent system
- Separate Country, Trading Center and Admin experiences

## Run
```bash
npm install
cp .env.example .env
npm run dev
```
Backend default: `http://localhost:8000`

## Backend integration used
- POST `/auth/login`
- GET `/country/dashboard`, `/country/inventory`, `/country/objectives`, `/country/trades`
- POST `/trades/`
- GET `/trading-center/dashboard`
- POST `/trade-confirmation/{trade_id}`
- GET `/admin-dashboard/`
- POST `/game/start`, `/game/end`
- GET/POST `/rounds/`, POST `/rounds/{id}/start`, `/rounds/{id}/end`
- GET/POST `/countries/`, `/resources/`, `/inventory/`, `/objectives/`, `/crises/`
- GET `/trades/`, `/rankings/`

## Important backend note
The supplied `app/main.py` does not configure CORS. Add FastAPI `CORSMiddleware` for `http://localhost:5173` before browser integration.

## Preview fallback
The Country dashboard has tasteful fallback demo data so the visual design can still be previewed if the API is offline. Authenticated workflows still use the real backend endpoints.


## V3 design changes
- `/` now redirects directly to `/login`.
- Login is centered, dark, and cinematic.
- Landing page is no longer part of the normal flow.
- Country, Trading Center, and Admin screens use the same darker arena/market design language.
- Sign out returns to `/login`.

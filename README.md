# Dspire Event

Mobile-first event booking application for India-focused small party bookings. The repository is structured as a single deployable web application with a React frontend and a FastAPI backend.

## Project Structure

```text
/
  frontend/   Vite React TypeScript app
  backend/    FastAPI app
  README.md
  .gitignore
```

## Features

- Venue discovery with pricing and capacity filters
- Venue detail page with add-ons, availability snapshot, and sticky mobile booking CTA
- Hourly booking wizard with local draft persistence
- Checkout flow backed by a real FastAPI API
- Production mode where FastAPI serves the built SPA from the same web app

## Local Development

### Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Backend endpoints are available under `/api`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The Vite app uses `VITE_API_BASE_URL`.

- Development default: `http://localhost:8000`
- Production default: same origin, using `/api/...`

Create a local env file if needed:

```bash
echo "VITE_API_BASE_URL=http://localhost:8000" > frontend/.env.local
```

## Production Build

```bash
cd frontend
npm install
npm run build

cd ../backend
pip install -r requirements.txt
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000
```

When `frontend/dist` exists, the backend serves the built app and handles SPA route fallback.

## Deploy To Azure App Service

Target platform: Linux Azure App Service.

1. Build the frontend before deployment:

```bash
cd frontend
npm install
npm run build
```

2. Deploy the repository so the `frontend/dist` folder is included alongside `backend`.

3. Configure the Azure Web App startup command:

```bash
python -m uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

If your App Service starts from the repository root, use:

```bash
cd backend && python -m uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

4. Set application settings in Azure App Service:

- `PORT`: provided by Azure automatically on Linux App Service, but the app supports a default fallback for local development
- `PYTHONPATH=/home/site/wwwroot/backend`
- `SCM_DO_BUILD_DURING_DEPLOYMENT=true` if using App Service build automation

5. Install backend dependencies during deployment from `backend/requirements.txt`.

### Recommended Azure Notes

- Use Linux App Service rather than Windows unless you specifically need IIS.
- Keep the frontend on same origin in production so browser CORS is avoided.
- Move secrets to App Service configuration when you add auth, payments, notifications, or database connectivity.

## Future TODOs

- Authentication and user accounts
- Razorpay payment integration
- Coupons and promotions
- Database persistence
- Admin portal
- Vendor onboarding
- WhatsApp and email notifications
- Calendar sync

# 8-Byte Assignment

A stock portfolio tracking app with a Node.js backend and React + Vite frontend.

## Overview

- `backend/`: Express API that fetches stock data and enriches a portfolio.
- `frontend/`: React + TypeScript + Vite app showing portfolio, summaries, and metrics.

## Prerequisites

- Node.js 18+ (recommended)
- npm 10+ (or yarn/pnpm)
- Internet access (for stock data APIs)

## Setup

### 1) Clone repository

```bash
git clone <repo-url>
cd "e:/8-Byte Assignment"
```

### 2) Backend install

```bash
cd backend
npm install
```

### 3) Frontend install

```bash
cd ../frontend
npm install
```

## Backend configuration

Create `backend/.env` with:

```env
PORT=3001
```

CORS origin is configured in `backend/src/index.js`:

- `http://localhost:5173`

## Running locally

### Backend

```bash
cd backend
npm run dev
```

- Server URL: `http://localhost:5000`
- Health: `GET /health`
- Portfolio API: `GET /api/portfolio`

### Frontend

```bash
cd frontend
npm run dev
```

- App URL: `http://localhost:5173`

## Build & preview

```bash
cd frontend
npm run build
npm run preview
```

## API endpoint

`GET /api/portfolio`

Response:

- `success` (boolean)
- `data` (array of enriched stocks)
- `totalInvestment` (number)

Each stock includes:

- `investment`
- `cmp`, `presentValue`, `gainLoss`, `gainLossPercent`
- `peRatio`, `latestEarnings`

## Scripts

### Backend

- `npm run dev`: Start server with nodemon

### Frontend

- `npm run dev`: Start Vite
- `npm run build`: TypeScript + Vite build
- `npm run lint`: ESLint check
- `npm run preview`: Production preview

## Notes

- Backend uses CommonJS (`type: commonjs`) while frontend uses ESModules.
- Stock caching key: `stock_<exchange>`; refresh after cache TTL.

## Optional improvements

- Add `.env.example` file.
- Add tests and `npm test` script.
- Add CI lint/build checks.

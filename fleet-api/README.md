# Fleet-Tracker API (`fleet-api`)

NestJS REST API and Socket.IO gateway for the [Fleet-Tracker](../README.md) platform.

## Setup

```bash
npm install
cp .env.example .env   # Fill in DATABASE_URL, JWT_SECRET, MAPBOX_ACCESS_TOKEN, DEVICE_API_KEY
```

## Scripts

```bash
# Development
npm run start:dev

# Production build & start
npm run build
npm run start:prod

# Tests
npm run test
npm run test:e2e
```

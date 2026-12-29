# Fleet-Tracker

A fleet management and vehicle GPS tracking platform built as a graduation project. It combines on-vehicle ESP32/ESP32-CAM hardware, a NestJS + PostgreSQL/PostGIS backend, a Next.js admin web dashboard, and a React Native (Expo) driver app.

## Structure

```text
Fleet-Tracker/
├── fleet-api/                   # NestJS REST API, Socket.IO gateway, TypeORM + PostGIS
├── fleet-admin/                 # Next.js admin dashboard (Mapbox GL)
├── fleet-driver/                # React Native (Expo) driver mobile app
└── firmware/
    ├── esp32-tracker/main.cpp   # ESP32: NEO-6M GPS, AS608 fingerprint, telemetry HTTP POST
    └── esp32-cam/esp_cam_main.cpp # ESP32-CAM: UART trigger, VGA JPEG upload
```

## Stack

- Backend: NestJS, TypeScript, TypeORM, Socket.IO, JWT, Docker
- Database: PostgreSQL + PostGIS (`geography(Point, 4326)`)
- Web Admin: Next.js, TypeScript, Tailwind CSS, Mapbox GL
- Mobile App: React Native, Expo, TypeScript, Zustand
- Firmware: ESP32, ESP32-CAM, C++ (Arduino), TinyGPS++, Adafruit Fingerprint (AS608)

## My Contributions

Team project. I worked on:
- ESP32 firmware reading NEO-6M GPS coordinates/speed/heading and AS608 fingerprint IDs, plus handling remote enroll/delete/clear commands from the backend.
- ESP32-CAM firmware listening on UART for `ID:<n>` triggers and uploading JPEG verification photos via HTTPS multipart POST.
- GPS tracking ingestion endpoints in `fleet-api` with PostgreSQL/PostGIS storage and live Mapbox display.
- Database schema and parts of the React Native driver app.

## Running Locally

### Backend (`fleet-api`)
```bash
cd fleet-api
npm install
cp .env.example .env
npm run start:dev
```
Fill in `DATABASE_URL`, `JWT_SECRET`, `MAPBOX_ACCESS_TOKEN`, and `DEVICE_API_KEY` in `.env`.

### Admin Dashboard (`fleet-admin`)
```bash
cd fleet-admin
npm install
cp .env.example .env.local
npm run dev
```

### Driver App (`fleet-driver`)
```bash
cd fleet-driver
npm install
cp .env.example .env
npm start
```

### Firmware (`firmware/`)
Before flashing, replace the placeholders in both `.cpp` files:
- `WIFI_SSID`, `WIFI_PASSWORD`
- `BACKEND_URL` / `host`
- `DEVICE_API_KEY` (must match `fleet-api/.env`)
- `DEVICE_ID`

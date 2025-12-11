# CodeBolt Restaurant Dashboard

Automated Restaurant Dashboard you can resell as “$99 setup + $29/mo”. Pulls a restaurant’s Google Sheet into a hosted API + React dashboard so owners get KPIs, charts, and insights without touching spreadsheets.

## Features
- Live sync from Google Sheets (`DailyData` tab) using a service account.
- Express API that normalizes sheet rows into typed JSON and computes KPIs, channel mix, and insights.
- React + Vite frontend with Tailwind + Recharts for KPIs, line/bar charts, and a daily table.
- Clean separation of server/client, .env templates, and production-ready proxy config.

## Project Structure
```
restaurant-dashboard/
  server/
    src/
      index.js
      config/
        sheetsClient.js
      routes/
        metrics.js
    package.json
    .env.example
  client/
    src/
      main.jsx
      App.jsx
      index.css
      components/
        Layout.jsx
        KpiCards.jsx
        SalesChart.jsx
        OrdersByDayChart.jsx
        DailyTable.jsx
    index.html
    package.json
    tailwind.config.js
    postcss.config.js
    vite.config.js
```

## Getting Started
### Prerequisites
- Node.js 18+
- Google Cloud project with a service account that has Google Sheets API enabled.

### 1. Configure Google Sheet
1. Create a sheet with a tab named `DailyData`.
2. Row 1 headers (exactly): `Date | TotalSales | TotalOrders | NewCustomers | RepeatCustomers | DeliveryOrders | DineInOrders | TopItem | Notes`.
3. Share the sheet with the service account email (`Editor`).

### 2. Backend setup (`/server`)
1. `cd server`
2. Copy env template: `cp .env.example .env`
3. Fill in:
   - `PORT` – server port (default 4000)
   - `GOOGLE_PROJECT_ID`, `GOOGLE_CLIENT_EMAIL`, `GOOGLE_PRIVATE_KEY` – service account credentials (keep `\n` sequences in the private key)
   - `GOOGLE_SHEETS_ID` – ID from the sheet URL
4. Install deps: `npm install`
5. Start dev server: `npm run dev`

The API exposes `GET /api/metrics` (and `/health`). Metrics response includes summary KPIs, weekly comparison, chart series, and the raw daily objects.

### 3. Frontend setup (`/client`)
1. `cd client`
2. Install deps: `npm install`
3. Run dev server: `npm run dev`

The Vite dev server proxies `/api/*` to `http://localhost:4000`, so both apps run simultaneously without CORS headaches.

### Sample data fallback
If the backend cannot reach Google Sheets (missing/invalid env vars, offline service, etc.) it automatically serves a curated sample dataset so the UI still renders for demos. Watch the server logs for the `Metrics fallback` message to know when mock data is in use.

## Deploying
- **Backend**: Deploy `server` folder to Render/Railway/Heroku. Set the env vars above. Enable keep-alive if the platform sleeps on free tiers.
- **Frontend**: Deploy `client` build output (`npm run build`) to Vercel/Netlify. Configure an environment variable `VITE_API_URL` or change the proxy target in `vite.config.js` to point at the live backend.

## Customizing
- Update Tailwind theme or components to match branding.
- Extend `computeMetrics` (server) for more KPIs (food cost %, labor, etc.).
- Swap Google Sheets for Airtable/Postgres later without touching the React UI by keeping the `/api/metrics` contract.

## Selling It
Bundle onboarding: have the restaurant duplicate the sheet + share access, drop their sheet ID + service account creds into your hosted backend, then invite them to the hosted frontend dashboard URL.

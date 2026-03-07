# MeroKissan

MeroKissan is a React + Vite web application for climate-resilient agriculture support. It provides a farmer-focused dashboard experience with modules for climate risk, irrigation guidance, market insights, storage planning, and finance support.

## Overview

The app starts with a login and onboarding screen, then routes users to a dashboard and multiple agriculture intelligence modules. Current data is powered by local mock data for fast prototyping and UI development.

## Features

- Farmer login UI with language selection (English, Nepali, Hindi)
- Farmer onboarding form (name, location, crop type, land size)
- Dashboard overview cards for weather, risk alerts, crop status, market snapshot, and recommendations
- Climate Intelligence page with:
  - Yield prediction
  - Heat and drought risk indicators
  - Seasonal forecast
  - Crop advisory suggestions
- Irrigation and Water Optimization page with:
  - Recommended irrigation timing
  - Soil moisture indicator
  - Weekly water usage
  - Irrigation tips
- Market and Price Prediction page with:
  - Predicted crop prices by market
  - Nearby market price snapshot
  - Demand forecast
  - Best market recommendation
- Storage and Post-Harvest page with:
  - Nearby storage options
  - Spoilage risk indicator
  - Dispatch timing suggestion
- Finance and Risk Protection page with:
  - Loan eligibility indicator
  - Micro-insurance options
  - Financial advisory

## Tech Stack

- React 18
- React Router DOM 6
- Vite 5
- Tailwind CSS 3
- PostCSS + Autoprefixer

## Project Structure

```text
src/
  components/
    DashboardCard/
    Navbar/
    Sidebar/
  data/
    mockData.js
  pages/
    Climate/
    Dashboard/
    Finance/
    Irrigation/
    Login/
    Market/
    Storage/
  App.jsx
  index.css
  main.jsx
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start development server

```bash
npm run dev
```

### 3. Build for production

```bash
npm run build
```

### 4. Preview production build

```bash
npm run preview
```

## Available Scripts

- `npm run dev`: Starts Vite dev server
- `npm run build`: Creates production build
- `npm run preview`: Serves production build locally

## Routing

Main routes defined in `src/App.jsx`:

- `/` -> Login
- `/dashboard` -> Dashboard
- `/climate` -> Climate Intelligence
- `/irrigation` -> Irrigation and Water
- `/market` -> Market and Price
- `/storage` -> Storage and Post-Harvest
- `/finance` -> Finance and Risk

Unknown routes redirect back to `/`.

## Styling

Tailwind CSS is configured with custom `leaf` and `earth` color palettes in `tailwind.config.js`, giving the UI an agriculture-focused visual theme.

## Current Data Source

All dashboard/module content currently comes from static data in `src/data/mockData.js`.

## Next Improvements

- Connect to real backend APIs for weather, market, and advisory data
- Add authentication and persistent user sessions
- Save onboarding profile data
- Add unit and integration tests
- Improve accessibility and multilingual content coverage

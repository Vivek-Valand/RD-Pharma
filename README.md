# RD Pharma

RD Pharma is a React + Vite pharmacy admin dashboard UI with authentication pages, customer management, order generation, and order delivery flows.

## Tech Stack

- React 19
- Vite 7
- React Router DOM 7
- Lucide React (icons)
- React Leaflet + Leaflet (map on dashboard)
- ESLint 9

## Current Status

- Frontend-focused project with demo/static data.
- No backend API integration yet.
- Auth pages currently simulate navigation (no real authentication).

## Features

- Auth pages:
  - Login
  - Register
  - Forgot Password
- Admin layout with sidebar and top navbar
- Dashboard:
  - Summary cards
  - Pharmacy location activity map (Leaflet)
- Customer Management:
  - Customer list with search
  - Add customer form
- Order Generate:
  - Order list
  - Multi-section order creation form
- Order Delivery:
  - Delivery list with search and sort
  - Add delivery assignment form
- Pharmacist Profile management form

## Routes

- `/` -> Login
- `/register` -> Register
- `/forgot-password` -> Forgot Password
- `/admin/dashboard` -> Dashboard
- `/admin/customer-management` -> Customer list
- `/admin/customer-management/add` -> Add customer
- `/admin/order-generate` -> Order list
- `/admin/order-generate/add` -> Create order
- `/admin/order-delivery` -> Delivery list
- `/admin/order-delivery/add` -> Add delivery
- `/admin/pharmist-profile` -> Pharmacist profile

## Getting Started

### Prerequisites

- Node.js 18+ (recommended: latest LTS)
- npm 9+

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open the local URL shown by Vite (usually `http://localhost:5173`).

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

```text
src/
  layouts/
    Layout.jsx
  pages/
    auth/
    customer/
    dashboard/
    order-delivery/
    order-generate/
    profile/
  styles/
  App.jsx
  main.jsx
```

## Notes

- Leaflet marker assets are configured in `Dashboard.jsx` for Vite compatibility.
- Styling is modularized in `src/styles/*.css` and imported through `src/index.css`.

## Future Improvements

- Connect forms and tables to backend APIs
- Add real authentication and protected routes
- Add form validation and error handling
- Add unit/integration tests

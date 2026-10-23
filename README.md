# NasPos BackOffice: POS admin dashboard

The back-office web app for a point-of-sale system. Store owners use it to track sales, stock, branches, cash collection, purchasing and promotions. It is built with Angular 19 and Tailwind CSS v4.

**Live demo:** https://pos-dashboard-lac.vercel.app

> **Demo login:** `test@gmail.com` / `123456`. The app runs on the front end only, with mock data, so you can click through everything.

## Screenshots

| Login | Dashboard |
| --- | --- |
| ![Login](docs/screenshots/login-desktop.png) | ![Dashboard](docs/screenshots/dashboard-desktop.png) |
| **Items & Inventory** | **Cash Collection** |
| ![Inventory](docs/screenshots/inventory-desktop.png) | ![Cash collection](docs/screenshots/cash-collection-desktop.png) |
| **Promotions & Discounts** | **Reports** |
| ![Promotions](docs/screenshots/promotions-desktop.png) | ![Reports](docs/screenshots/reports-desktop.png) |

<p align="center">
  <img src="docs/screenshots/login-mobile.png" width="220" alt="Login on mobile" />
  <img src="docs/screenshots/dashboard-mobile.png" width="220" alt="Dashboard on mobile" />
  <img src="docs/screenshots/inventory-mobile.png" width="220" alt="Inventory on mobile" />
</p>

## Features

- **Dashboard:** daily sales, closings and sales by branch, shown in ApexCharts line and donut charts, plus low-stock alerts.
- **Pages:** User roles and permissions, items and inventory (with product detail and add product), wholesale, stores and locations, cash collection, purchasing, promotions (discounts, coupons and membership offers), reports, suppliers and settings.
- **Login:** an auth guard on every dashboard route, plus a redirect guard so a signed-in user doesn't see the login page again.
- **Languages:** English and Arabic through `@ngx-translate`.
- **Responsive:** on phones and tablets the sidebar collapses into a drawer.
- Toast notifications (`ngx-toastr`) and reusable shared components (modal, accordion, loader, icons).

## Tech stack

Angular 19 (standalone components and lazy-loaded feature modules) · TypeScript · Tailwind CSS v4 · ApexCharts · ngx-translate · RxJS · deployed on Vercel

## Project structure

```
src/app/
  core/        services (auth) and HTTP interceptors
  features/    one folder per area: dashboard, inventory, purchasing, promotion, …
  layout/      header, sidebar, footer
  shared/      reusable UI (modal, accordion, loader, icons)
src/assets/i18n/   en.json, ar.json
```

## Run locally

```bash
npm install
npm start          # http://localhost:4200
npm run build      # production build in dist/
npm test           # Karma unit tests
```

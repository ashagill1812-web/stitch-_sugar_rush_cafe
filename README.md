# Sugar Rush Café — Full-Stack Web Application

> *"Life is Sweeter Here!"* — A modern, full-stack dessert café web application built from Google Stitch designs, featuring a warm pastel editorial React frontend and a persistent Node.js + Express + SQLite backend.

---

## Tech Stack

- **Frontend** (`stitch_sugar_rush_caf_experience/frontend/`):
  - React 19, TypeScript, Vite
  - Tailwind CSS v3 (custom Sugar Rush Café design tokens)
  - React Router DOM v7
- **Backend** (`stitch_sugar_rush_caf_experience/backend/`):
  - Node.js (built-in `node:sqlite` via `DatabaseSync`)
  - Express 5, TypeScript, Zod validation
  - JWT authentication + `scrypt` password hashing, Helmet, CORS, Morgan

---

## Project Structure

```text
.
├── .gitignore
├── README.md
└── stitch_sugar_rush_caf_experience/
    ├── README.md                            # Quick local run guide
    ├── sugar_rush_caf_design_system.md      # Google Stitch design tokens & specs
    ├── frontend/                            # React + Vite + Tailwind CSS app
    ├── backend/                             # Express + TypeScript + SQLite API
    └── *_sugar_rush_caf/                    # Original Google Stitch HTML screens
```

---

## Pages & Routes

| Page | Route | Highlights |
| --- | --- | --- |
| Home | `/` | Hero showcase, popular categories, best sellers, Chef's Special, `SWEET20` promo banner, testimonials, newsletter |
| Our Menu | `/menu` | Live search, 10 category tabs, price/rating sorting, wishlist heart toggle, add-to-cart |
| Product Details | `/product/:id` | Portion size & add-on toppings price calculator, quantity stepper, ingredients & allergens |
| Cart & Checkout | `/cart` | Quantity controls, `SWEET20` 20% discount coupon, 5% GST, payment methods, order confirmation |
| Table Reservation | `/reservation` | Date, time slot, party size, special requests, instant `#RES-xxx` confirmation |
| About Us | `/about` | Brand story, mission & vision, quality promise |
| Gallery | `/gallery` | Filterable masonry photo gallery with lightbox preview |
| Login / Sign Up | `/login` | Sign In / Sign Up tabs, JWT auth, and demo Google login |
| Customer Profile | `/profile` | Personal info, saved addresses, order history, reservations, wishlist |
| Admin Dashboard | `/admin` | KPI overview, weekly sales chart, menu CRUD, order status updates, reservations & customers |

---

## Backend API Endpoints

- `GET /api/health` — Service & database health check
- `GET / POST / PUT / DELETE /api/products` — Dessert catalog filtering, sorting, and management
- `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/demo`, `GET /api/auth/me` — Customer authentication
- `GET / POST /api/orders`, `POST /api/orders/validate-coupon`, `PATCH /api/orders/:id/status` — Order checkout & tracking
- `GET / POST /api/reservations`, `PATCH /api/reservations/:id/status` — Table bookings
- `GET /api/wishlist`, `POST /api/wishlist/toggle` — Saved dessert wishlist
- `GET /api/customers` — Customer directory with order aggregates
- `GET /api/gallery` — Filterable café gallery items
- `POST /api/newsletter` — Sweet Club newsletter signup
- `GET /api/admin/dashboard` — Live KPIs and weekly sales analytics

---

## Getting Started (Local Development)

### Prerequisites
- **Node.js** v22+ (tested on Node v24.20.0 with built-in `node:sqlite`)
- **npm** (on Windows PowerShell, use `npm.cmd` if execution policy restricts `npm.ps1`)

### 1. Start the Backend (`http://localhost:5000`)

```powershell
cd .\stitch_sugar_rush_caf_experience\backend
copy .env.example .env
npm.cmd install
npm.cmd run dev
```

The backend automatically creates and seeds `backend/data/sugar_rush.db` on startup.

### 2. Start the Frontend (`http://localhost:5173`)

In a second terminal:

```powershell
cd .\stitch_sugar_rush_caf_experience\frontend
npm.cmd install
npm.cmd run dev
```

Open **[http://localhost:5173](http://localhost:5173)** in your browser. All `/api/*` calls are proxied to `http://localhost:5000` by Vite.

### Demo Credentials & Promo Code
- **Demo Customer**: `meera@example.com` / `password123` (or click **Continue with Google** on `/login`)
- **Checkout Coupon**: `SWEET20` (20% off subtotal)

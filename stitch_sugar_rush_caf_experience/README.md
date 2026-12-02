# Sugar Rush Café — Full-Stack Run Guide

This project contains the **React + Vite + Tailwind CSS** frontend (`frontend/`) and the **Node.js + Express + TypeScript + SQLite** backend (`backend/`) for **Sugar Rush Café**.

---

## Prerequisites

- **Node.js** v22+ (v24.20.0 verified — uses built-in `node:sqlite`)
- **npm** (use `npm.cmd` in Windows PowerShell if script execution policy restricts `npm.ps1`)

---

## Option 1: Run Backend and Frontend in Two Terminals (Recommended)

### Terminal 1 — Start the Backend API (`http://localhost:5000`)

```powershell
cd .\stitch_sugar_rush_caf_experience\backend
npm.cmd install
npm.cmd run dev
```

The backend automatically initializes and seeds `backend/data/sugar_rush.db` on startup.

### Terminal 2 — Start the Frontend App (`http://localhost:5173`)

```powershell
cd .\stitch_sugar_rush_caf_experience\frontend
npm.cmd install
npm.cmd run dev
```

Open **[http://localhost:5173](http://localhost:5173)** in your browser. All `/api/*` requests from the frontend are automatically proxied to `http://localhost:5000` via `frontend/vite.config.ts`.

---

## Option 2: Run Both Together in a Single PowerShell Terminal

From the `stitch_sugar_rush_caf_experience` project folder:

```powershell
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\backend'; npm.cmd run dev"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\frontend'; npm.cmd run dev"
```

Or run both in the background within one shell:

```powershell
$backend = Start-Process -FilePath "npm.cmd" -ArgumentList "--prefix", ".\backend", "run", "dev" -PassThru -NoNewWindow
$frontend = Start-Process -FilePath "npm.cmd" -ArgumentList "--prefix", ".\frontend", "run", "dev" -PassThru -NoNewWindow
```

To stop them later:

```powershell
Stop-Process -Id $backend.Id, $frontend.Id -Force
```

---

## Useful URLs & Demo Credentials

- **Storefront Home**: `http://localhost:5173/`
- **Our Menu**: `http://localhost:5173/menu`
- **Shopping Cart & Checkout**: `http://localhost:5173/cart` (try coupon `SWEET20` for 20% off)
- **Table Reservation**: `http://localhost:5173/reservation`
- **Login / Sign Up**: `http://localhost:5173/login`
  - **Demo Account**: `meera@example.com` / `password123` (or click **Continue with Google**)
- **Customer Profile**: `http://localhost:5173/profile`
- **Admin Portal**: `http://localhost:5173/admin`
- **Backend Health Check**: `http://localhost:5000/api/health`

---

## Useful Scripts

### Backend (`backend/`)
- `npm.cmd run dev` — Start development server with live reload (`tsx watch`)
- `npm.cmd run build` — Compile TypeScript to `dist/`
- `npm.cmd run start` — Run compiled production server
- `npm.cmd run seed` — Seed SQLite database if empty

### Frontend (`frontend/`)
- `npm.cmd run dev` — Start Vite development server
- `npm.cmd run build` — Typecheck and build production bundle to `dist/`
- `npm.cmd run preview` — Preview production bundle locally

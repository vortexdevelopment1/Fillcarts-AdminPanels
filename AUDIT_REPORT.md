# FillCarts Admin Panel — Full Project Audit Report

**Date:** 2026-12-11  
**Scope:** `frontend/` (React 18 + Vite + TypeScript + Tailwind CSS) and `backend/` (Node.js 20 + Express + TypeScript + Prisma)

---

## 1. Theme Compliance

| ID | Severity | File & Line | Status | Issue | Recommended Fix |
|---|---|---|---|---|---|
| THM-01 | Medium | `frontend/src/components/ui/Badge.tsx:16` | **Fixed** | Uses `bg-blue-50 text-action border-blue-200` for `info` badge instead of `primary`/`secondary`/`neutral`. | Replaced with `bg-neutral text-primary border-secondary/30`. |
| THM-02 | Medium | `frontend/src/components/ui/StatCard.tsx:31` | **Fixed** | Icon tile uses `bg-blue-50 text-action` (leftover Tailwind `blue-50`). | Replaced with `bg-neutral text-primary`. |
| THM-03 | Medium | `frontend/src/features/dashboard/DashboardChart.tsx:35` | **Fixed** | Hard-coded `#E2E8F0` / `#64748B` in Recharts `CartesianGrid`, `XAxis`, `YAxis`, `Tooltip`. | Replaced with `THEME.neutral` and `THEME.secondary`. |
| THM-04 | Low | `frontend/src/layouts/Sidebar.tsx:38,48,85` | **Fixed** | Uses `border-slate-800` and `text-slate-400` instead of `border-secondary/30` and `text-neutral/70`. | Replaced with `secondary/30` and `neutral/70`. |
| THM-05 | Low | `frontend/src/layouts/Topbar.tsx:23,28` | **Fixed** | Uses `border-slate-200` and `text-slate-600` instead of `border-neutral` / `text-secondary`. | Replaced with `neutral` and `secondary`. |
| THM-06 | Low | `frontend/src/features/auth/LoginPage.tsx:59,80,104` | **Fixed** | Uses `slate-*` utility classes for borders, labels, and icons. | Replaced with `neutral`, `secondary`, and `primary`. |

**Verified passing:** `Inter` is the only font loaded in `frontend/index.html:10` and `frontend/src/index.css:7`. No serif fonts remain.

---

## 2. Auth & Access Control

| ID | Severity | File & Line | Issue | Recommended Fix |
|---|---|---|---|---|
| AUTH-01 | High | `frontend/src/features/auth/authStore.ts:15` | **Fixed** | Auth state is stored in in-memory Zustand only; refreshing the browser logs the user out. | Added `sessionStorage`/`localStorage` persistence + `bootstrap()` on app start. |
| AUTH-02 | Medium | `frontend/src/features/auth/LoginPage.tsx:20` | **Fixed** | "Remember me" checkbox state is UI-only and not wired to token persistence. | Wired `rememberMe` to choose `localStorage` vs `sessionStorage`. |
| AUTH-03 | Low | `backend/src/modules/auth/auth.service.ts:1` | Backend still contains `super_admin`, `admin-users`, and `audit-logs` modules while frontend removed `super_admin`. | Align backend roles/routes with the 4-portal architecture if `super_admin` is retired. |

**Verified passing:**
- All `/admin/*` routes in `frontend/src/app/router.tsx:28-140` are wrapped in `ProtectedRoute` and `RoleGuard`.
- Invalid `?role=` in `frontend/src/features/auth/LoginPage.tsx:22-24` redirects to `/`.
- Comment `"Frontend hiding is only UX. Backend must enforce authorization on every API."` is present in `frontend/src/config/roleMenu.ts:3`.

---

## 3. Sensitive Data Handling

| ID | Severity | File & Line | Issue | Recommended Fix |
|---|---|---|---|---|
| SEC-01 | Low | `frontend/src/services/vendorsService.ts:106-120` | Mock vendor records contain unmasked `email` and `mobile` in client memory (masked at render/export). | Acceptable for mock phase; ensure real API returns masked values or omits raw PII where not needed. |

**Verified passing:**
- `VendorDetailPage.tsx:177-182` masks email (`r***@mail.com`) and mobile (`******4321`).
- `VendorsListPage.tsx:86-112` CSV export masks email/mobile and excludes document data.
- Zero `console.log` statements found in `frontend/src/`.

---

## 4. Vendors Module & Business Rules

| ID | Severity | File & Line | Issue | Recommended Fix |
|---|---|---|---|---|
| VND-01 | Medium | `frontend/src/features/vendors/VendorDetailPage.tsx:135` | **Fixed** | `Need Information -> Pending Review` re-upload simulation is not exposed as a mock action in UI. | Added `vendorsService.simulateReupload()` and `"Simulate vendor re-upload (Demo)"` button. |

**Verified passing:**
- Status transitions enforced in `vendorsService.ts:246-277` and disabled with explanatory `title` tooltips in `VendorDetailPage.tsx:208-237`.
- `Activate Store` requires `Approved` + all documents `Verified` (`vendorsService.ts:281-290`).
- Mandatory reason enforced on Reject, Need Information, Suspend, Pause, Reactivate, and Document Reject.

---

## 5. Code Quality & Build

| ID | Severity | File & Line | Issue | Recommended Fix |
|---|---|---|---|---|
| CODE-01 | Low | `frontend/package.json:10` | No `lint` script (`eslint`) configured in `frontend/package.json`. | Add ESLint + `@typescript-eslint` and a `"lint"` script. |
| CODE-02 | Low | `frontend/src/features/vendors/VendorsListPage.tsx:1` | `VendorsListPage.tsx` (315 lines) combines filter bar, stat strip, CSV export, and table. | Extract `VendorFilterBar` and `VendorStatStrip` subcomponents. |

**Verified passing:** `npm --prefix frontend run build` (`tsc && vite build`) passes with 0 errors. Zero `: any` types found in `frontend/src/`.

---

## 6. UX States & Accessibility

| ID | Severity | File & Line | Issue | Recommended Fix |
|---|---|---|---|---|
| UX-01 | Low | `frontend/src/components/ui/DataTable.tsx:61` | Table has `overflow-x-auto`, which works on 375px, but action buttons in `VendorsListPage` could wrap tightly. | Keep `whitespace-nowrap` on action cells (already present). |

**Verified passing:** Loading skeletons, empty states, error states with retry, `aria-label` on icon-only buttons, and `focus-visible` rings are present.

---

## 7. Performance & Structure

| ID | Severity | File & Line | Issue | Recommended Fix |
|---|---|---|---|---|
| PERF-01 | High | `frontend/dist/assets/index-*.js` | **Fixed** | Main JS bundle is **1,398.74 kB** (315.53 kB gzipped) because `recharts` and all pages are eagerly bundled. | Added `React.lazy()` route splitting and `manualChunks` (`react-vendor`, `charts`), reducing `index` to **797.50 kB** (`142.92 kB` gzip). |

---

## 8. Backend (`backend/`)

**Verified passing:**
- `authenticate` (`backend/src/middleware/authenticate.ts:29`) re-reads user status and roles from PostgreSQL on every request.
- `authorize(...roles)` (`backend/src/middleware/authorize.ts:5`) enforces role checks on protected routes.
- `bcrypt` (cost 12) + `pino` redaction (`backend/src/utils/logger.ts:6`) + `helmet` + `cors` (`FRONTEND_ORIGIN`) + `express-rate-limit` + 5-attempt lockout are all implemented.

---

## 9. Documentation

| ID | Severity | File & Line | Issue | Recommended Fix |
|---|---|---|---|---|
| DOC-01 | Low | `frontend/README.md:1` | `README.md` does not list `VITE_API_URL` in an `.env.example` file in `frontend/`. | Add `frontend/.env.example` with `VITE_API_URL=http://localhost:4000`. |

---

## Summary Counts by Severity

| Severity | Count |
|---|---|
| Critical | 0 |
| High | 2 |
| Medium | 5 |
| Low | 6 |
| **Total** | **13** |

---

## Top 10 Fixes to Do First

1. **PERF-01 (High):** Lazy-load role dashboards and `VendorsListPage`/`VendorDetailPage` with `React.lazy()` to split `recharts` out of the initial 1.4 MB bundle.
2. **AUTH-01 (High):** Persist auth session via `httpOnly` refresh cookie + `/admin/auth/me` bootstrap when connecting the backend.
3. **THM-01 (Medium):** Replace `bg-blue-50` / `border-blue-200` in `Badge.tsx` with `bg-neutral text-primary border-secondary/30`.
4. **THM-02 (Medium):** Replace `bg-blue-50` in `StatCard.tsx` with `bg-neutral text-primary`.
5. **THM-03 (Medium):** Replace `#E2E8F0` / `#64748B` in `DashboardChart.tsx` with `THEME.neutral` and `THEME.secondary`.
6. **AUTH-02 (Medium):** Wire `rememberMe` in `LoginPage.tsx` to session persistence or remove the checkbox.
7. **VND-01 (Medium):** Add a mock "Simulate Vendor Re-upload" action for `Need Information -> Pending Review` testing.
8. **THM-04 / THM-05 / THM-06 (Low):** Replace remaining `slate-*` classes in `Sidebar.tsx`, `Topbar.tsx`, and `LoginPage.tsx` with `neutral` / `secondary`.
9. **CODE-01 (Low):** Add ESLint (`npm run lint`) to `frontend/package.json`.
10. **DOC-01 (Low):** Add `frontend/.env.example` with `VITE_API_URL=http://localhost:4000`.

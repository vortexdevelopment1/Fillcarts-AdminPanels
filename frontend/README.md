# FillCarts Admin Panel — Frontend

Role-based admin web application built with React 18, Vite, TypeScript, Tailwind CSS, React Router v6, Zustand, Lucide Icons, and Recharts.

## Portal Flow

1. **`/` (`PortalSelectPage`)**: Dark workspace selector with 4 role portals (Operations, Finance, Customer Support, Marketing).
2. **`/login?role=<slug>` (`LoginPage`)**: Role-scoped login. Only users holding the selected role can sign in.
3. **`/admin/<role>`**: Role-specific dashboard with stat cards, Recharts bar chart, recent activity table, and role-scoped sidebar.
4. **Vendors Module (`/admin/vendors`, `/admin/vendors/:id`)**: Available to `operations_admin` only. Powered by `src/services/vendorsService.ts` (26 mock vendors) with tabs (`Applications`, `Active Vendors`, `Suspended`), masked email/mobile, document verification, status transition rules, activity timeline, and masked CSV export.

## Run Instructions

```bash
cd frontend
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Demo Accounts (any password ≥ 4 chars)

- **Operations Admin**: `priya.nair@fillcarts.com`
- **Finance Admin**: `elena.rostova@fillcarts.com`
- **Customer Support Admin**: `neha.kapoor@fillcarts.com`
- **Marketing Admin**: `marcus.chen@fillcarts.com`

## How to Connect the Real Backend

1. Set `VITE_API_URL=http://localhost:4000` in `frontend/.env`.
2. Replace mock implementations in:
   - `src/services/apiClient.ts`
   - `src/services/authService.ts`
   - `src/services/dashboardService.ts`
3. Frontend menu/route hiding in `src/config/roleMenu.ts` is UX only; the backend enforces authorization on every API endpoint.

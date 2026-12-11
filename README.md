# FillCarts Admin Panels

Monorepo for the FillCarts role-based Admin Panels (`frontend/`) and upcoming backend API (`backend/`).

## Folder Structure

```
Fillcarts-AdminPanels/
├── .gitignore
├── README.md
├── BRANCHING.md
├── frontend/          # React + Vite + TypeScript + Tailwind CSS
└── backend/           # Node + Express + TypeScript + Prisma (planned)
```

## Running Frontend

```bash
cd frontend
npm install
npm run dev
```

Build & typecheck:
```bash
cd frontend
npx tsc --noEmit
npm run build
```

## Running Backend (Planned)

```bash
cd backend
npm install
npm run dev
```

## Branches

| Branch | Purpose |
| --- | --- |
| `main` | Production-ready base |
| `develop` | Integration branch |
| `feature/shared-core` | Shared UI, auth, layout, router, theme |
| `feature/operations-admin` | Operations Admin portal (vendors, riders, orders, catalog) |
| `feature/finance-admin` | Finance Admin portal |
| `feature/support-admin` | Customer Support Admin portal |
| `feature/marketing-admin` | Marketing Admin portal |
| `feature/backend-core` | Backend API & Prisma schema |

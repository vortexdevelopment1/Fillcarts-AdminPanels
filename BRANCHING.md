# Branching & Deployment Rules

- **One role = one branch.**
  - Operations work only in `feature/operations-admin`
  - Finance work only in `feature/finance-admin`
  - Support work only in `feature/support-admin`
  - Marketing work only in `feature/marketing-admin`
  - Backend work only in `feature/backend-core`
  - Shared code (login, layout, UI components, theme, `authStore`, `router`) only in `feature/shared-core`
- **Role folder isolation:** Each role branch edits only its own folder:
  - `frontend/src/features/<role>/`
  - `frontend/src/services/<role>/`
  - `frontend/src/types/<role>.ts`
- **No direct commits to `main` or `develop`.** Merge only through Pull Requests.
- **Syncing shared changes:** After `feature/shared-core` changes are merged into `develop`, merge `develop` into all role branches.
- **Commit format:** `type(scope): message`, e.g. `feat(operations): vendors list page`.
- **Deployment:** Each role branch is a separate Vercel project (`Root Directory`: `frontend`, env `VITE_PORTAL_ROLE=<role>`, `Production Branch` = that role's branch). Backend is deployed separately (Render/Railway).

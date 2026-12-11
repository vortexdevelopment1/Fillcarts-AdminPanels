import React, { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from '../features/auth/ProtectedRoute';
import { useAuthStore } from '../features/auth/authStore';
import { AdminLayout } from '../layouts/AdminLayout';
import { PageLoader } from '../components/ui';
import { getDefaultDashboardForRoles } from '../config/permissions';
import { operationsRoutes } from '../features/operations/routes';
import { financeRoutes } from '../features/finance/routes';
import { supportRoutes } from '../features/support/routes';
import { marketingRoutes } from '../features/marketing/routes';

const PortalSelectPage = lazy(() =>
  import('../features/auth/PortalSelectPage').then((m) => ({ default: m.PortalSelectPage }))
);
const LoginPage = lazy(() =>
  import('../features/auth/LoginPage').then((m) => ({ default: m.LoginPage }))
);
const NotFoundPage = lazy(() =>
  import('../features/auth/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

const DefaultAdminRedirect: React.FC = () => {
  const user = useAuthStore((s) => s.user);
  if (!user) return <Navigate to="/" replace />;
  return <Navigate to={getDefaultDashboardForRoles(user.roles)} replace />;
};

const allRoleRoutes = [
  ...operationsRoutes,
  ...financeRoutes,
  ...supportRoutes,
  ...marketingRoutes,
];

export const AppRouter: React.FC = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<PortalSelectPage />} />
        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DefaultAdminRedirect />} />
          {allRoleRoutes.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
};

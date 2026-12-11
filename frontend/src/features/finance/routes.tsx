import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';
import { RoleGuard } from '../auth/RoleGuard';
import { getAllowedRolesForMenu } from '../../config/roleMenu';

const FinanceDashboard = lazy(() =>
  import('./FinanceDashboard').then((m) => ({ default: m.FinanceDashboard }))
);
const ModulePlaceholderPage = lazy(() =>
  import('../placeholder/ModulePlaceholderPage').then((m) => ({
    default: m.ModulePlaceholderPage,
  }))
);

export const financeRoutes: RouteObject[] = [
  {
    path: 'finance',
    element: (
      <RoleGuard allowedRoles={['finance_admin']}>
        <FinanceDashboard />
      </RoleGuard>
    ),
  },
  {
    path: 'finance-ops',
    element: (
      <RoleGuard allowedRoles={getAllowedRolesForMenu('finance')}>
        <ModulePlaceholderPage
          title="Finance & Settlements"
          description="Payments, vendor payouts, and reconciliation."
        />
      </RoleGuard>
    ),
  },
];

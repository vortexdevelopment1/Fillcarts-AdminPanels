import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';
import { RoleGuard } from '../auth/RoleGuard';
import { getAllowedRolesForMenu } from '../../config/roleMenu';

const OperationsDashboard = lazy(() =>
  import('./OperationsDashboard').then((m) => ({ default: m.OperationsDashboard }))
);
const VendorsListPage = lazy(() =>
  import('./vendors/VendorsListPage').then((m) => ({ default: m.VendorsListPage }))
);
const VendorDetailPage = lazy(() =>
  import('./vendors/VendorDetailPage').then((m) => ({ default: m.VendorDetailPage }))
);
const ModulePlaceholderPage = lazy(() =>
  import('../placeholder/ModulePlaceholderPage').then((m) => ({
    default: m.ModulePlaceholderPage,
  }))
);

export const operationsRoutes: RouteObject[] = [
  {
    path: 'operations',
    element: (
      <RoleGuard allowedRoles={['operations_admin']}>
        <OperationsDashboard />
      </RoleGuard>
    ),
  },
  {
    path: 'vendors',
    element: (
      <RoleGuard allowedRoles={['operations_admin']}>
        <VendorsListPage />
      </RoleGuard>
    ),
  },
  {
    path: 'vendors/:id',
    element: (
      <RoleGuard allowedRoles={['operations_admin']}>
        <VendorDetailPage />
      </RoleGuard>
    ),
  },
  {
    path: 'orders',
    element: (
      <RoleGuard allowedRoles={getAllowedRolesForMenu('orders')}>
        <ModulePlaceholderPage
          title="Orders Management"
          description="Live order tracking and fulfillment workflows."
        />
      </RoleGuard>
    ),
  },
  {
    path: 'riders',
    element: (
      <RoleGuard allowedRoles={getAllowedRolesForMenu('riders')}>
        <ModulePlaceholderPage
          title="Riders Management"
          description="Rider onboarding, fleet status, and delivery assignments."
        />
      </RoleGuard>
    ),
  },
  {
    path: 'catalog',
    element: (
      <RoleGuard allowedRoles={getAllowedRolesForMenu('catalog')}>
        <ModulePlaceholderPage
          title="Catalog Management"
          description="Product categories, inventory, and pricing."
        />
      </RoleGuard>
    ),
  },
];

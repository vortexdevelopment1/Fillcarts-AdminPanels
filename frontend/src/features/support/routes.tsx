import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';
import { RoleGuard } from '../auth/RoleGuard';
import { getAllowedRolesForMenu } from '../../config/roleMenu';

const SupportDashboard = lazy(() =>
  import('./SupportDashboard').then((m) => ({ default: m.SupportDashboard }))
);
const ModulePlaceholderPage = lazy(() =>
  import('../placeholder/ModulePlaceholderPage').then((m) => ({
    default: m.ModulePlaceholderPage,
  }))
);

export const supportRoutes: RouteObject[] = [
  {
    path: 'support',
    element: (
      <RoleGuard allowedRoles={['support_admin']}>
        <SupportDashboard />
      </RoleGuard>
    ),
  },
  {
    path: 'support-tickets',
    element: (
      <RoleGuard allowedRoles={getAllowedRolesForMenu('support')}>
        <ModulePlaceholderPage
          title="Support Tickets"
          description="Customer issue resolution and refund requests."
        />
      </RoleGuard>
    ),
  },
  {
    path: 'customers',
    element: (
      <RoleGuard allowedRoles={getAllowedRolesForMenu('customers')}>
        <ModulePlaceholderPage
          title="Customers"
          description="Customer profiles, order history, and support context."
        />
      </RoleGuard>
    ),
  },
];

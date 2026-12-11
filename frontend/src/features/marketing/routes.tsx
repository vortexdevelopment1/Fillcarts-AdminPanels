import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';
import { RoleGuard } from '../auth/RoleGuard';
import { getAllowedRolesForMenu } from '../../config/roleMenu';

const MarketingDashboard = lazy(() =>
  import('./MarketingDashboard').then((m) => ({ default: m.MarketingDashboard }))
);
const ModulePlaceholderPage = lazy(() =>
  import('../placeholder/ModulePlaceholderPage').then((m) => ({
    default: m.ModulePlaceholderPage,
  }))
);

export const marketingRoutes: RouteObject[] = [
  {
    path: 'marketing',
    element: (
      <RoleGuard allowedRoles={['marketing_admin']}>
        <MarketingDashboard />
      </RoleGuard>
    ),
  },
  {
    path: 'marketing-campaigns',
    element: (
      <RoleGuard allowedRoles={getAllowedRolesForMenu('marketing')}>
        <ModulePlaceholderPage
          title="Marketing Campaigns"
          description="Coupons, banners, and promotional campaigns."
        />
      </RoleGuard>
    ),
  },
  {
    path: 'reports',
    element: (
      <RoleGuard allowedRoles={getAllowedRolesForMenu('reports')}>
        <ModulePlaceholderPage
          title="Reports & Analytics"
          description="Cross-portal performance and operational reports."
        />
      </RoleGuard>
    ),
  },
];

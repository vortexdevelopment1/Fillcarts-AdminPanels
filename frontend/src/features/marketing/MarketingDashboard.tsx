import React from 'react';
import { RoleDashboardTemplate } from '../dashboard-shared/RoleDashboardTemplate';

export const MarketingDashboard: React.FC = () => {
  return (
    <RoleDashboardTemplate
      role="marketing_admin"
      heading="Marketing Overview"
      subheading="Active coupons, live banners, campaigns, and featured vendors."
    />
  );
};

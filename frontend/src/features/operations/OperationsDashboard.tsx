import React from 'react';
import { RoleDashboardTemplate } from '../dashboard-shared/RoleDashboardTemplate';

export const OperationsDashboard: React.FC = () => {
  return (
    <RoleDashboardTemplate
      role="operations_admin"
      heading="Operations Overview"
      subheading="Live orders, vendor & rider onboarding, and delivery health."
    />
  );
};

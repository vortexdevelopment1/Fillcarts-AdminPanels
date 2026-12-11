import React from 'react';
import { RoleDashboardTemplate } from '../dashboard-shared/RoleDashboardTemplate';

export const SupportDashboard: React.FC = () => {
  return (
    <RoleDashboardTemplate
      role="support_admin"
      heading="Customer Support Overview"
      subheading="Active tickets, escalations, refund requests, and resolution metrics."
    />
  );
};

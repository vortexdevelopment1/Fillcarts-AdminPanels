import React from 'react';
import { RoleDashboardTemplate } from '../dashboard-shared/RoleDashboardTemplate';

export const FinanceDashboard: React.FC = () => {
  return (
    <RoleDashboardTemplate
      role="finance_admin"
      heading="Finance Overview"
      subheading="Daily payments, vendor settlements, payout batches, and refunds."
    />
  );
};

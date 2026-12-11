import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { RoleDashboardTemplate } from '../dashboard-shared/RoleDashboardTemplate';
import { vendorsService } from '../../services/operations/vendorsService';
import { Card } from '../../components/ui';

export const OperationsDashboard: React.FC = () => {
  const [pendingVendors, setPendingVendors] = useState<number | null>(null);

  useEffect(() => {
    vendorsService
      .getSummaryCounts()
      .then((c) => setPendingVendors(c.pendingReview))
      .catch(() => setPendingVendors(null));
  }, []);

  const vendorQuickCard = (
    <Card className="flex flex-wrap items-center justify-between gap-3 p-4">
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-secondary">
          Pending Vendor Applications
        </p>
        <p className="mt-1 text-2xl font-bold text-primary">
          {pendingVendors ?? '—'}
        </p>
      </div>
      <Link
        to="/admin/vendors"
        className="inline-flex items-center gap-1.5 rounded-lg border border-secondary px-3.5 py-2 text-sm font-medium text-primary hover:bg-neutral"
      >
        Review Vendors
        <ArrowRight className="h-4 w-4" />
      </Link>
    </Card>
  );

  return (
    <RoleDashboardTemplate
      role="operations_admin"
      heading="Operations Overview"
      subheading="Live orders, vendor & rider onboarding, and delivery health."
      extraSection={vendorQuickCard}
    />
  );
};

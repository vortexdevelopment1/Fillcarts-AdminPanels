import React, { useEffect, useState } from 'react';
import { ActivityItem, Role } from '../../types';
import { ROLE_DASHBOARD_CARDS } from '../../config/roleCards';
import { dashboardService, DashboardPayload } from '../../services/dashboardService';
import {
  Badge,
  Card,
  Column,
  DataTable,
  Skeleton,
  StatCard,
} from '../../components/ui';
import { DashboardChart } from './DashboardChart';

interface RoleDashboardTemplateProps {
  role: Role;
  heading: string;
  subheading: string;
  extraSection?: React.ReactNode;
}

export const RoleDashboardTemplate: React.FC<RoleDashboardTemplateProps> = ({
  role,
  heading,
  subheading,
  extraSection,
}) => {
  const [payload, setPayload] = useState<DashboardPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    dashboardService
      .getDashboardData(role)
      .then((res) => {
        if (active) setPayload(res);
      })
      .catch((err) => {
        if (active) {
          setError(err instanceof Error ? err.message : 'Failed to load dashboard.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [role]);

  const cards = ROLE_DASHBOARD_CARDS[role];

  const activityColumns: Column<ActivityItem>[] = [
    {
      key: 'title',
      header: 'Activity',
      render: (item) => (
        <div>
          <p className="font-medium text-primary">{item.title}</p>
          <p className="text-xs text-slate-500">{item.subtitle}</p>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (item) => <Badge variant={item.status}>{item.status}</Badge>,
    },
    {
      key: 'timestamp',
      header: 'Time',
      render: (item) => <span className="text-slate-500">{item.timestamp}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-primary">{heading}</h2>
        <p className="mt-0.5 text-sm text-slate-500">{subheading}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {cards.map((card) => (
          <StatCard key={card.id} data={card} />
        ))}
      </div>

      {extraSection}

      {loading ? (
        <Card className="p-5">
          <Skeleton className="mb-4 h-5 w-56" />
          <Skeleton className="h-72 w-full" />
        </Card>
      ) : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      ) : (
        payload && (
          <DashboardChart
            title={payload.chartTitle}
            primaryLabel={payload.primaryLabel}
            secondaryLabel={payload.secondaryLabel}
            data={payload.chartData}
          />
        )
      )}

      <div className="space-y-3">
        <h3 className="text-base font-semibold text-primary">Recent Activity</h3>
        <DataTable
          columns={activityColumns}
          data={payload?.recentActivity ?? []}
          rowKey={(item) => item.id}
          loading={loading}
          error={error}
        />
      </div>
    </div>
  );
};

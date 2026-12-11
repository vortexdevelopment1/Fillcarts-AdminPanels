import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

const ROUTE_TITLES: Array<{ match: (path: string) => boolean; title: string }> = [
  { match: (p) => p === '/admin/operations', title: 'Operations Dashboard' },
  { match: (p) => p === '/admin/finance', title: 'Finance Dashboard' },
  { match: (p) => p === '/admin/support', title: 'Support Dashboard' },
  { match: (p) => p === '/admin/marketing', title: 'Marketing Dashboard' },
  { match: (p) => p === '/admin/orders', title: 'Orders' },
  { match: (p) => p === '/admin/vendors', title: 'Vendors' },
  { match: (p) => p.startsWith('/admin/vendors/'), title: 'Vendor Details' },
  { match: (p) => p === '/admin/riders', title: 'Riders' },
  { match: (p) => p === '/admin/customers', title: 'Customers' },
  { match: (p) => p === '/admin/catalog', title: 'Catalog' },
  { match: (p) => p === '/admin/finance-ops', title: 'Finance' },
  { match: (p) => p === '/admin/support-tickets', title: 'Support' },
  { match: (p) => p === '/admin/marketing-campaigns', title: 'Marketing' },
  { match: (p) => p === '/admin/reports', title: 'Reports' },
];

export const AdminLayout: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  const title =
    ROUTE_TITLES.find((r) => r.match(pathname))?.title ?? 'FillCarts Admin';

  return (
    <div className="flex h-screen overflow-hidden bg-surface">
      <Sidebar
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <Topbar title={title} onOpenMobileMenu={() => setMobileOpen(true)} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

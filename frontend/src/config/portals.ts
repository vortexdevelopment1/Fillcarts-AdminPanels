import { PortalSlug, Role } from '../types';

export interface PortalConfig {
  id: PortalSlug;
  label: string;
  description: string;
  icon: 'Truck' | 'Wallet' | 'Headphones' | 'Megaphone';
  loginRole: Role;
  dashboardPath: string;
  modules: string[];
}

export const PORTALS: PortalConfig[] = [
  {
    id: 'operations',
    label: 'Operations Admin',
    description: 'Manage vendor and rider onboarding, orders and delivery monitoring.',
    icon: 'Truck',
    loginRole: 'operations_admin',
    dashboardPath: '/admin/operations',
    modules: ['Vendors', 'Riders', 'Orders', 'Catalog'],
  },
  {
    id: 'finance',
    label: 'Finance Admin',
    description: 'Handle payments, settlements, payouts and reconciliation.',
    icon: 'Wallet',
    loginRole: 'finance_admin',
    dashboardPath: '/admin/finance',
    modules: ['Payments', 'Settlements', 'Payouts', 'Refunds'],
  },
  {
    id: 'support',
    label: 'Customer Support Admin',
    description: 'Manage tickets, order issues and refund requests.',
    icon: 'Headphones',
    loginRole: 'support_admin',
    dashboardPath: '/admin/support',
    modules: ['Tickets', 'Order issues', 'Refunds'],
  },
  {
    id: 'marketing',
    label: 'Marketing Admin',
    description: 'Create coupons, offers, banners and campaigns.',
    icon: 'Megaphone',
    loginRole: 'marketing_admin',
    dashboardPath: '/admin/marketing',
    modules: ['Coupons', 'Banners', 'Campaigns'],
  },
];

export function getPortalBySlug(slug: string | null): PortalConfig | undefined {
  if (!slug) return undefined;
  return PORTALS.find((p) => p.id === slug);
}

export function getPortalByRole(role: Role): PortalConfig | undefined {
  return PORTALS.find((p) => p.loginRole === role);
}

export type Role =
  | 'operations_admin'
  | 'finance_admin'
  | 'support_admin'
  | 'marketing_admin';

export type PortalSlug = 'operations' | 'finance' | 'support' | 'marketing';

export type MenuKey =
  | 'dashboard'
  | 'orders'
  | 'vendors'
  | 'riders'
  | 'customers'
  | 'catalog'
  | 'finance'
  | 'support'
  | 'marketing'
  | 'reports';

export type AdminStatus = 'active' | 'inactive';

export interface User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  roles: Role[];
  status: AdminStatus;
  lastLogin: string;
  createdAt: string;
}

export interface StatCardData {
  id: string;
  title: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  iconKey: string;
}

export interface ChartPoint {
  label: string;
  primary: number;
  secondary: number;
}

export interface ActivityItem {
  id: string;
  title: string;
  subtitle: string;
  status: 'success' | 'warning' | 'danger' | 'info';
  timestamp: string;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

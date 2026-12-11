import { MenuKey, Role } from '../types';

// Frontend hiding is only UX. Backend must enforce authorization on every API.
export const ROLE_MENU: Record<Role, MenuKey[]> = {
  operations_admin: ['dashboard', 'orders', 'vendors', 'riders', 'catalog'],
  finance_admin: ['dashboard', 'finance', 'orders', 'reports'],
  support_admin: ['dashboard', 'support', 'orders', 'customers'],
  marketing_admin: ['dashboard', 'marketing', 'catalog', 'reports'],
};

export interface MenuItemConfig {
  key: MenuKey;
  label: string;
  path: string;
  iconName: string;
}

export const MENU_ITEMS: Record<MenuKey, MenuItemConfig> = {
  dashboard: {
    key: 'dashboard',
    label: 'Dashboard',
    path: '/admin/dashboard',
    iconName: 'LayoutDashboard',
  },
  orders: {
    key: 'orders',
    label: 'Orders',
    path: '/admin/orders',
    iconName: 'ShoppingBag',
  },
  vendors: {
    key: 'vendors',
    label: 'Vendors',
    path: '/admin/vendors',
    iconName: 'Store',
  },
  riders: {
    key: 'riders',
    label: 'Riders',
    path: '/admin/riders',
    iconName: 'Bike',
  },
  customers: {
    key: 'customers',
    label: 'Customers',
    path: '/admin/customers',
    iconName: 'Users',
  },
  catalog: {
    key: 'catalog',
    label: 'Catalog',
    path: '/admin/catalog',
    iconName: 'Package',
  },
  finance: {
    key: 'finance',
    label: 'Finance',
    path: '/admin/finance-ops',
    iconName: 'Wallet',
  },
  support: {
    key: 'support',
    label: 'Support',
    path: '/admin/support-tickets',
    iconName: 'Headphones',
  },
  marketing: {
    key: 'marketing',
    label: 'Marketing',
    path: '/admin/marketing-campaigns',
    iconName: 'Megaphone',
  },
  reports: {
    key: 'reports',
    label: 'Reports',
    path: '/admin/reports',
    iconName: 'BarChart3',
  },
};

export function getMenuKeysForRole(role: Role | null): MenuKey[] {
  if (!role) return [];
  return ROLE_MENU[role] ?? [];
}

export function getAllowedRolesForMenu(menuKey: MenuKey): Role[] {
  return (Object.keys(ROLE_MENU) as Role[]).filter((role) =>
    ROLE_MENU[role].includes(menuKey)
  );
}

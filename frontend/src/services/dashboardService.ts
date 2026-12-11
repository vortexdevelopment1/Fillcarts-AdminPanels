import { ActivityItem, ChartPoint, Role } from '../types';
import { mockDelay } from './apiClient';

export interface DashboardPayload {
  chartTitle: string;
  primaryLabel: string;
  secondaryLabel: string;
  chartData: ChartPoint[];
  recentActivity: ActivityItem[];
}

const MOCK_DASHBOARDS: Record<Role, DashboardPayload> = {
  operations_admin: {
    chartTitle: 'Hourly Orders vs Completed Deliveries',
    primaryLabel: 'Active Orders',
    secondaryLabel: 'Completed',
    chartData: [
      { label: '9 AM', primary: 42, secondary: 38 },
      { label: '11 AM', primary: 68, secondary: 61 },
      { label: '1 PM', primary: 95, secondary: 84 },
      { label: '3 PM', primary: 74, secondary: 70 },
      { label: '5 PM', primary: 110, secondary: 96 },
      { label: '7 PM', primary: 128, secondary: 115 },
    ],
    recentActivity: [
      {
        id: 'op-1',
        title: 'Vendor application #VND-4821',
        subtitle: 'FreshMart Organics awaiting document verification',
        status: 'warning',
        timestamp: '14m ago',
      },
      {
        id: 'op-2',
        title: 'Delayed delivery #ORD-99312',
        subtitle: 'Rider reassigned in Zone North-B',
        status: 'danger',
        timestamp: '32m ago',
      },
      {
        id: 'op-3',
        title: 'Rider batch approved',
        subtitle: '6 new riders activated for Downtown zone',
        status: 'success',
        timestamp: '1h ago',
      },
    ],
  },
  finance_admin: {
    chartTitle: 'Daily Gross Payments vs Settlements ($k)',
    primaryLabel: 'Payments ($k)',
    secondaryLabel: 'Settled ($k)',
    chartData: [
      { label: 'Mon', primary: 38, secondary: 32 },
      { label: 'Tue', primary: 42, secondary: 39 },
      { label: 'Wed', primary: 45, secondary: 40 },
      { label: 'Thu', primary: 41, secondary: 37 },
      { label: 'Fri', primary: 52, secondary: 46 },
      { label: 'Sat', primary: 49, secondary: 44 },
    ],
    recentActivity: [
      {
        id: 'fn-1',
        title: 'Payout Batch #PB-204',
        subtitle: '42 vendor payouts scheduled for 5:00 PM',
        status: 'info',
        timestamp: '20m ago',
      },
      {
        id: 'fn-2',
        title: 'Refund #REF-8821 processed',
        subtitle: '$46.50 returned to customer',
        status: 'success',
        timestamp: '1h ago',
      },
      {
        id: 'fn-3',
        title: 'On-hold payment flagged',
        subtitle: 'Order #ORD-99104 requires gateway reconciliation',
        status: 'warning',
        timestamp: '3h ago',
      },
    ],
  },
  support_admin: {
    chartTitle: 'Ticket Volume vs Resolved Today',
    primaryLabel: 'Incoming Tickets',
    secondaryLabel: 'Resolved',
    chartData: [
      { label: '9 AM', primary: 14, secondary: 10 },
      { label: '11 AM', primary: 22, secondary: 18 },
      { label: '1 PM', primary: 19, secondary: 17 },
      { label: '3 PM', primary: 25, secondary: 21 },
      { label: '5 PM', primary: 18, secondary: 16 },
    ],
    recentActivity: [
      {
        id: 'sp-1',
        title: 'Escalated Ticket #TKT-7741',
        subtitle: 'Missing item reported on Order #ORD-99210',
        status: 'danger',
        timestamp: '10m ago',
      },
      {
        id: 'sp-2',
        title: 'Refund approved #TKT-7738',
        subtitle: 'Partial refund issued for damaged packaging',
        status: 'success',
        timestamp: '45m ago',
      },
      {
        id: 'sp-3',
        title: 'Waiting for customer #TKT-7729',
        subtitle: 'Requested photo confirmation from customer',
        status: 'warning',
        timestamp: '2h ago',
      },
    ],
  },
  marketing_admin: {
    chartTitle: 'Coupon Redemptions vs Banner Clicks (x10)',
    primaryLabel: 'Redemptions',
    secondaryLabel: 'Banner Clicks',
    chartData: [
      { label: 'Mon', primary: 120, secondary: 180 },
      { label: 'Tue', primary: 145, secondary: 210 },
      { label: 'Wed', primary: 138, secondary: 195 },
      { label: 'Thu', primary: 172, secondary: 240 },
      { label: 'Fri', primary: 210, secondary: 290 },
    ],
    recentActivity: [
      {
        id: 'mk-1',
        title: 'Weekend Flash Coupon live',
        subtitle: 'Code SAVE20 activated for grocery category',
        status: 'success',
        timestamp: '35m ago',
      },
      {
        id: 'mk-2',
        title: 'Banner pending approval',
        subtitle: 'Summer Drinks hero banner awaiting sign-off',
        status: 'warning',
        timestamp: '2h ago',
      },
      {
        id: 'mk-3',
        title: 'Featured vendor updated',
        subtitle: 'GreenBasket added to homepage carousel',
        status: 'info',
        timestamp: '4h ago',
      },
    ],
  },
};

export const dashboardService = {
  async getDashboardData(role: Role): Promise<DashboardPayload> {
    return mockDelay(MOCK_DASHBOARDS[role], 220);
  },
};

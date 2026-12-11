import { AdminRole } from '@prisma/client';

export interface StatCardDto {
  id: string;
  title: string;
  value: string | number;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  iconKey: string;
}

const ROLE_STATS: Record<AdminRole, StatCardDto[]> = {
  super_admin: [
    { id: 'total-admins', title: 'Total Admin Users', value: 14, change: '+2 this month', trend: 'up', iconKey: 'ShieldCheck' },
    { id: 'active-admins', title: 'Active Admins', value: 12, change: '85.7% active', trend: 'up', iconKey: 'UserCheck' },
    { id: 'role-coverage', title: 'Operational Roles', value: 4, change: 'All staffed', trend: 'neutral', iconKey: 'Layers' },
    { id: 'audit-events', title: 'Audit Events (24h)', value: 18, change: 'Normal activity', trend: 'neutral', iconKey: 'FileText' },
  ],
  operations_admin: [
    { id: 'active-orders', title: 'Active Orders', value: 342, change: '+12% vs yesterday', trend: 'up', iconKey: 'ShoppingBag' },
    { id: 'pending-vendors', title: 'Pending Vendor Applications', value: 19, change: '5 urgent', trend: 'neutral', iconKey: 'Store' },
    { id: 'pending-riders', title: 'Pending Rider Applications', value: 27, change: '+4 today', trend: 'up', iconKey: 'UserPlus' },
    { id: 'delayed-deliveries', title: 'Delayed / Failed Deliveries', value: 8, change: '-3 vs yesterday', trend: 'up', iconKey: 'AlertTriangle' },
    { id: 'online-riders', title: 'Online Riders', value: 164, change: '92% fleet active', trend: 'up', iconKey: 'Bike' },
  ],
  finance_admin: [
    { id: 'todays-payments', title: "Today's Payments", value: '$48,920', change: '+9.4% vs avg', trend: 'up', iconKey: 'DollarSign' },
    { id: 'pending-settlements', title: 'Pending Settlements', value: '$12,450', change: '14 vendors', trend: 'neutral', iconKey: 'Clock' },
    { id: 'payout-batches', title: 'Payout Batches', value: 6, change: '2 scheduled today', trend: 'up', iconKey: 'Layers' },
    { id: 'failed-payments', title: 'Failed / On-Hold Payments', value: 5, change: '-2 vs yesterday', trend: 'up', iconKey: 'AlertCircle' },
    { id: 'refunds-to-process', title: 'Refunds to Process', value: 11, change: '$1,280 total', trend: 'neutral', iconKey: 'RotateCcw' },
  ],
  support_admin: [
    { id: 'open-tickets', title: 'Open Tickets', value: 43, change: '-6 vs yesterday', trend: 'up', iconKey: 'MessageSquare' },
    { id: 'escalated', title: 'Escalated', value: 7, change: '2 high priority', trend: 'down', iconKey: 'AlertOctagon' },
    { id: 'waiting-customer', title: 'Waiting for Customer', value: 15, change: 'Avg wait 3h', trend: 'neutral', iconKey: 'Clock' },
    { id: 'refund-requests', title: 'Refund Requests', value: 9, change: 'Pending review', trend: 'neutral', iconKey: 'RotateCcw' },
    { id: 'resolved-today', title: 'Resolved Today', value: 31, change: '94% CSAT', trend: 'up', iconKey: 'CheckCircle2' },
  ],
  marketing_admin: [
    { id: 'active-coupons', title: 'Active Coupons', value: 24, change: '1,420 redemptions', trend: 'up', iconKey: 'Ticket' },
    { id: 'live-banners', title: 'Live Banners', value: 8, change: '4.8% avg CTR', trend: 'up', iconKey: 'Image' },
    { id: 'campaigns', title: 'Campaigns', value: 5, change: '2 ending soon', trend: 'neutral', iconKey: 'Megaphone' },
    { id: 'pending-approval', title: 'Pending Approval', value: 3, change: 'Needs review', trend: 'neutral', iconKey: 'Clock' },
    { id: 'featured-vendors', title: 'Featured Vendors', value: 16, change: '+3 this week', trend: 'up', iconKey: 'Star' },
  ],
};

export const dashboardService = {
  getStatsForRole(role: AdminRole): StatCardDto[] {
    return ROLE_STATS[role];
  },
};

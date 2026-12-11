import { PaginatedResult } from '../../types';
import {
  ApplicationStatus,
  DocumentStatus,
  StoreStatus,
  Vendor,
  VendorSummaryCounts,
} from '../../types/operations';
import { ApiError, mockDelay } from '../apiClient';

const CITIES = ['New York', 'Austin', 'Chicago', 'Seattle', 'Miami'];
const CATEGORIES = ['Grocery', 'Bakery', 'Pharmacy', 'Organic', 'Beverages'];

function buildMockVendors(): Vendor[] {
  const seeds: Array<{
    businessName: string;
    ownerName: string;
    appStatus: ApplicationStatus;
    storeStatus: StoreStatus;
    docStatus: DocumentStatus;
  }> = [
    { businessName: 'FreshMart Organics', ownerName: 'Rohan Sharma', appStatus: 'Pending Review', storeStatus: 'Paused', docStatus: 'Pending' },
    { businessName: 'GreenBasket Market', ownerName: 'Anita Desai', appStatus: 'Approved', storeStatus: 'Active', docStatus: 'Verified' },
    { businessName: 'Metro Daily Needs', ownerName: 'David Kim', appStatus: 'Need Information', storeStatus: 'Paused', docStatus: 'Rejected' },
    { businessName: 'Sunrise Bakery & Co', ownerName: 'Maria Garcia', appStatus: 'Approved', storeStatus: 'Active', docStatus: 'Verified' },
    { businessName: 'CarePlus Pharmacy', ownerName: 'Vikram Patel', appStatus: 'Pending Review', storeStatus: 'Paused', docStatus: 'Verified' },
    { businessName: 'Urban Pantry', ownerName: 'Claire Bennett', appStatus: 'Approved', storeStatus: 'Active', docStatus: 'Verified' },
    { businessName: 'PureLeaf Grocers', ownerName: 'Sanjay Gupta', appStatus: 'Approved', storeStatus: 'Suspended', docStatus: 'Verified' },
    { businessName: 'Harbor Fresh Foods', ownerName: 'Liam OConnor', appStatus: 'Pending Review', storeStatus: 'Paused', docStatus: 'Pending' },
    { businessName: 'Bistro Bakehouse', ownerName: 'Nadia Khan', appStatus: 'Need Information', storeStatus: 'Paused', docStatus: 'Pending' },
    { businessName: 'QuickMed Express', ownerName: 'Arjun Nair', appStatus: 'Approved', storeStatus: 'Active', docStatus: 'Verified' },
    { businessName: 'Valley Produce', ownerName: 'Hannah Brooks', appStatus: 'Rejected', storeStatus: 'Paused', docStatus: 'Rejected' },
    { businessName: 'CitySips Beverages', ownerName: 'Carlos Mendez', appStatus: 'Approved', storeStatus: 'Active', docStatus: 'Verified' },
    { businessName: 'PrimeChoice Mart', ownerName: 'Meera Iyer', appStatus: 'Pending Review', storeStatus: 'Paused', docStatus: 'Verified' },
    { businessName: 'Golden Crust Bakery', ownerName: 'Thomas Wright', appStatus: 'Approved', storeStatus: 'Suspended', docStatus: 'Verified' },
    { businessName: 'NatureBox Store', ownerName: 'Pooja Verma', appStatus: 'Pending Review', storeStatus: 'Paused', docStatus: 'Pending' },
    { businessName: 'Cornerstone Pharmacy', ownerName: 'Kevin Park', appStatus: 'Approved', storeStatus: 'Active', docStatus: 'Verified' },
    { businessName: 'BlueRidge Organics', ownerName: 'Sophia Chen', appStatus: 'Need Information', storeStatus: 'Paused', docStatus: 'Rejected' },
    { businessName: 'Oakwood Grocers', ownerName: 'Daniel Scott', appStatus: 'Approved', storeStatus: 'Active', docStatus: 'Verified' },
    { businessName: 'DailyHarvest Co', ownerName: 'Ritu Kapoor', appStatus: 'Pending Review', storeStatus: 'Paused', docStatus: 'Pending' },
    { businessName: 'Artisan Roasters', ownerName: 'Lucas Meyer', appStatus: 'Approved', storeStatus: 'Active', docStatus: 'Verified' },
    { businessName: 'WellCare Meds', ownerName: 'Ayesha Siddiqui', appStatus: 'Approved', storeStatus: 'Paused', docStatus: 'Verified' },
    { businessName: 'Maple Street Market', ownerName: 'Noah Adams', appStatus: 'Approved', storeStatus: 'Active', docStatus: 'Verified' },
    { businessName: 'FreshSip Juices', ownerName: 'Kavita Joshi', appStatus: 'Pending Review', storeStatus: 'Paused', docStatus: 'Verified' },
    { businessName: 'Evergreen Foods', ownerName: 'Ethan Hunt', appStatus: 'Approved', storeStatus: 'Suspended', docStatus: 'Verified' },
    { businessName: 'Sparkle Mart', ownerName: 'Divya Menon', appStatus: 'Need Information', storeStatus: 'Paused', docStatus: 'Pending' },
    { businessName: 'Crown Bakery', ownerName: 'Oliver Grant', appStatus: 'Approved', storeStatus: 'Active', docStatus: 'Verified' },
  ];

  return seeds.map((s, idx) => {
    const num = idx + 1;
    const daysAgo = idx * 2 + 1;
    const createdAt = new Date(Date.now() - daysAgo * 86400000).toISOString();
    const first = s.ownerName.split(' ')[0].toLowerCase();

    return {
      id: `vnd-${100 + num}`,
      businessName: s.businessName,
      ownerName: s.ownerName,
      email: `${first}.vendor${num}@mail.com`,
      mobile: `+1 555-02${String(num).padStart(2, '0')}4321`,
      city: CITIES[idx % CITIES.length],
      category: CATEGORIES[idx % CATEGORIES.length],
      storeName: `${s.businessName} - ${CITIES[idx % CITIES.length]}`,
      status: s.storeStatus,
      applicationStatus: s.appStatus,
      documents: [
        {
          id: `doc-${num}-1`,
          type: 'Business Registration',
          fileName: `business_reg_${100 + num}.pdf`,
          status: s.docStatus,
          uploadedAt: createdAt,
          ...(s.docStatus === 'Rejected' ? { rejectionReason: 'Blurry scan, please re-upload' } : {}),
        },
        {
          id: `doc-${num}-2`,
          type: 'Tax / GST Certificate',
          fileName: `tax_cert_${100 + num}.pdf`,
          status: s.appStatus === 'Approved' ? 'Verified' : s.docStatus,
          uploadedAt: createdAt,
        },
        {
          id: `doc-${num}-3`,
          type: 'Food / Trade License',
          fileName: `trade_license_${100 + num}.pdf`,
          status: s.appStatus === 'Approved' ? 'Verified' : 'Pending',
          uploadedAt: createdAt,
        },
      ],
      createdAt,
      updatedAt: createdAt,
      activity: [
        {
          id: `act-${num}-1`,
          who: s.ownerName,
          action: 'Application Submitted',
          at: createdAt,
        },
      ],
    };
  });
}

let mockVendors: Vendor[] = buildMockVendors();

export type VendorTab = 'applications' | 'active' | 'suspended';

export interface VendorListQuery {
  tab?: VendorTab;
  search?: string;
  applicationStatus?: ApplicationStatus | 'all';
  city?: string;
  category?: string;
  fromDate?: string;
  toDate?: string;
  sortBy?: 'businessName' | 'city' | 'category' | 'createdAt';
  sortDir?: 'asc' | 'desc';
  page?: number;
  pageSize?: number;
}

export const vendorsService = {
  getFilterOptions() {
    return { cities: CITIES, categories: CATEGORIES };
  },

  async getSummaryCounts(): Promise<VendorSummaryCounts> {
    return mockDelay({
      pendingReview: mockVendors.filter((v) => v.applicationStatus === 'Pending Review').length,
      needInformation: mockVendors.filter((v) => v.applicationStatus === 'Need Information').length,
      active: mockVendors.filter((v) => v.status === 'Active').length,
      suspended: mockVendors.filter((v) => v.status === 'Suspended').length,
    }, 150);
  },

  async list(query: VendorListQuery = {}): Promise<PaginatedResult<Vendor>> {
    const {
      tab = 'applications',
      search = '',
      applicationStatus = 'all',
      city = 'all',
      category = 'all',
      fromDate = '',
      toDate = '',
      sortBy = 'createdAt',
      sortDir = 'desc',
      page = 1,
      pageSize = 10,
    } = query;

    const q = search.trim().toLowerCase();

    const filtered = mockVendors.filter((v) => {
      if (tab === 'applications' && v.applicationStatus === 'Approved' && v.status === 'Active') {
        return false;
      }
      if (tab === 'active' && v.status !== 'Active') {
        return false;
      }
      if (tab === 'suspended' && v.status !== 'Suspended') {
        return false;
      }

      if (applicationStatus !== 'all' && v.applicationStatus !== applicationStatus) return false;
      if (city !== 'all' && v.city !== city) return false;
      if (category !== 'all' && v.category !== category) return false;

      if (fromDate && new Date(v.createdAt) < new Date(fromDate)) return false;
      if (toDate) {
        const end = new Date(toDate);
        end.setHours(23, 59, 59, 999);
        if (new Date(v.createdAt) > end) return false;
      }

      if (
        q &&
        !v.businessName.toLowerCase().includes(q) &&
        !v.ownerName.toLowerCase().includes(q) &&
        !v.email.toLowerCase().includes(q) &&
        !v.mobile.toLowerCase().includes(q)
      ) {
        return false;
      }

      return true;
    });

    filtered.sort((a, b) => {
      let cmp = 0;
      if (sortBy === 'createdAt') {
        cmp = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      } else {
        cmp = a[sortBy].localeCompare(b[sortBy]);
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * pageSize;

    return mockDelay({
      items: filtered.slice(start, start + pageSize),
      total,
      page: safePage,
      pageSize,
      totalPages,
    });
  },

  async getById(id: string): Promise<Vendor> {
    const found = mockVendors.find((v) => v.id === id);
    if (!found) throw new ApiError('Vendor not found.', 404);
    return mockDelay({ ...found, documents: [...found.documents], activity: [...found.activity] }, 180);
  },

  async verifyDocument(vendorId: string, docId: string, actorName: string): Promise<Vendor> {
    const vendor = mockVendors.find((v) => v.id === vendorId);
    if (!vendor) throw new ApiError('Vendor not found.', 404);

    vendor.documents = vendor.documents.map((d) =>
      d.id === docId ? { ...d, status: 'Verified', rejectionReason: undefined } : d
    );
    const doc = vendor.documents.find((d) => d.id === docId);
    vendor.updatedAt = new Date().toISOString();
    vendor.activity = [
      {
        id: `act-${Date.now()}`,
        who: actorName,
        action: `Document Verified: ${doc?.type ?? docId}`,
        at: vendor.updatedAt,
      },
      ...vendor.activity,
    ];
    return mockDelay({ ...vendor }, 180);
  },

  async rejectDocument(
    vendorId: string,
    docId: string,
    reason: string,
    actorName: string
  ): Promise<Vendor> {
    const vendor = mockVendors.find((v) => v.id === vendorId);
    if (!vendor) throw new ApiError('Vendor not found.', 404);

    vendor.documents = vendor.documents.map((d) =>
      d.id === docId ? { ...d, status: 'Rejected', rejectionReason: reason } : d
    );
    const doc = vendor.documents.find((d) => d.id === docId);
    vendor.updatedAt = new Date().toISOString();
    vendor.activity = [
      {
        id: `act-${Date.now()}`,
        who: actorName,
        action: `Document Rejected: ${doc?.type ?? docId}`,
        reason,
        at: vendor.updatedAt,
      },
      ...vendor.activity,
    ];
    return mockDelay({ ...vendor }, 180);
  },

  async reviewDecision(
    vendorId: string,
    decision: 'approve' | 'reject' | 'need_info',
    reason: string,
    actorName: string
  ): Promise<Vendor> {
    const vendor = mockVendors.find((v) => v.id === vendorId);
    if (!vendor) throw new ApiError('Vendor not found.', 404);

    if (vendor.applicationStatus !== 'Pending Review') {
      throw new ApiError('Only Pending Review applications can be decided.', 400);
    }

    const now = new Date().toISOString();
    if (decision === 'approve') {
      vendor.applicationStatus = 'Approved';
      vendor.activity = [
        { id: `act-${Date.now()}`, who: actorName, action: 'Application Approved', reason, at: now },
        ...vendor.activity,
      ];
    } else if (decision === 'reject') {
      vendor.applicationStatus = 'Rejected';
      vendor.activity = [
        { id: `act-${Date.now()}`, who: actorName, action: 'Application Rejected', reason, at: now },
        ...vendor.activity,
      ];
    } else {
      vendor.applicationStatus = 'Need Information';
      vendor.activity = [
        { id: `act-${Date.now()}`, who: actorName, action: 'Requested More Information', reason, at: now },
        ...vendor.activity,
      ];
    }
    vendor.updatedAt = now;
    return mockDelay({ ...vendor }, 200);
  },

  async activateStore(vendorId: string, actorName: string): Promise<Vendor> {
    const vendor = mockVendors.find((v) => v.id === vendorId);
    if (!vendor) throw new ApiError('Vendor not found.', 404);
    if (vendor.applicationStatus !== 'Approved') {
      throw new ApiError('Application must be Approved first.', 400);
    }
    const allVerified = vendor.documents.every((d) => d.status === 'Verified');
    if (!allVerified) {
      throw new ApiError('All required documents must be Verified before activating store.', 400);
    }

    const now = new Date().toISOString();
    vendor.status = 'Active';
    vendor.updatedAt = now;
    vendor.activity = [
      { id: `act-${Date.now()}`, who: actorName, action: 'Store Activated', at: now },
      ...vendor.activity,
    ];
    return mockDelay({ ...vendor }, 200);
  },

  async changeStoreStatus(
    vendorId: string,
    nextStatus: StoreStatus,
    reason: string,
    actorName: string
  ): Promise<Vendor> {
    const vendor = mockVendors.find((v) => v.id === vendorId);
    if (!vendor) throw new ApiError('Vendor not found.', 404);

    const now = new Date().toISOString();
    vendor.status = nextStatus;
    vendor.updatedAt = now;
    vendor.activity = [
      {
        id: `act-${Date.now()}`,
        who: actorName,
        action: `Store ${nextStatus}`,
        reason,
        at: now,
      },
      ...vendor.activity,
    ];
    return mockDelay({ ...vendor }, 200);
  },

  async simulateReupload(vendorId: string): Promise<Vendor> {
    const vendor = mockVendors.find((v) => v.id === vendorId);
    if (!vendor) throw new ApiError('Vendor not found.', 404);
    if (vendor.applicationStatus !== 'Need Information') {
      throw new ApiError('Re-upload is only available when status is Need Information.', 400);
    }

    const now = new Date().toISOString();
    vendor.applicationStatus = 'Pending Review';
    vendor.documents = vendor.documents.map((d) =>
      d.status === 'Rejected' ? { ...d, status: 'Pending', rejectionReason: undefined, uploadedAt: now } : d
    );
    vendor.updatedAt = now;
    vendor.activity = [
      {
        id: `act-${Date.now()}`,
        who: vendor.ownerName,
        action: 'Vendor Re-uploaded Documents (Mock)',
        at: now,
      },
      ...vendor.activity,
    ];
    return mockDelay({ ...vendor }, 200);
  },
};

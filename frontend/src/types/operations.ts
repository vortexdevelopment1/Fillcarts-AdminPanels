export type ApplicationStatus =
  | 'Pending Review'
  | 'Need Information'
  | 'Approved'
  | 'Rejected';

export type StoreStatus = 'Active' | 'Paused' | 'Suspended';

export type DocumentStatus = 'Pending' | 'Verified' | 'Rejected';

export interface VendorDocument {
  id: string;
  type: string;
  fileName: string;
  status: DocumentStatus;
  rejectionReason?: string;
  uploadedAt: string;
}

export interface VendorActivity {
  id: string;
  who: string;
  action: string;
  reason?: string;
  at: string;
}

export interface Vendor {
  id: string;
  businessName: string;
  ownerName: string;
  email: string;
  mobile: string;
  city: string;
  category: string;
  storeName: string;
  status: StoreStatus;
  applicationStatus: ApplicationStatus;
  documents: VendorDocument[];
  createdAt: string;
  updatedAt: string;
  activity: VendorActivity[];
}

export interface VendorSummaryCounts {
  pendingReview: number;
  needInformation: number;
  active: number;
  suspended: number;
}

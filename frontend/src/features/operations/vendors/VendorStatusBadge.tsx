import React from 'react';
import { Badge, BadgeVariant } from '../../../components/ui';
import { ApplicationStatus, DocumentStatus, StoreStatus } from '../../../types/operations';

const APP_VARIANTS: Record<ApplicationStatus, BadgeVariant> = {
  'Pending Review': 'warning',
  'Need Information': 'info',
  Approved: 'success',
  Rejected: 'danger',
};

const STORE_VARIANTS: Record<StoreStatus, BadgeVariant> = {
  Active: 'success',
  Paused: 'warning',
  Suspended: 'danger',
};

const DOC_VARIANTS: Record<DocumentStatus, BadgeVariant> = {
  Pending: 'warning',
  Verified: 'success',
  Rejected: 'danger',
};

export const ApplicationStatusBadge: React.FC<{ status: ApplicationStatus }> = ({ status }) => (
  <Badge variant={APP_VARIANTS[status]}>{status}</Badge>
);

export const StoreStatusBadge: React.FC<{ status: StoreStatus }> = ({ status }) => (
  <Badge variant={STORE_VARIANTS[status]}>{status}</Badge>
);

export const DocumentStatusBadge: React.FC<{ status: DocumentStatus }> = ({ status }) => (
  <Badge variant={DOC_VARIANTS[status]}>{status}</Badge>
);

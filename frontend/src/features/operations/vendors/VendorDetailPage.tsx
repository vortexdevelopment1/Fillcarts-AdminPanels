import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, PauseCircle, PlayCircle, Ban } from 'lucide-react';
import { StoreStatus, Vendor } from '../../../types/operations';
import { vendorsService } from '../../../services/operations/vendorsService';
import { useAuthStore } from '../../auth/authStore';
import { maskEmail, maskMobile } from '../../../utils/mask';
import { formatDateTime } from '../../../utils/format';
import { Button, Card, Skeleton, useToastStore } from '../../../components/ui';
import { ApplicationStatusBadge, StoreStatusBadge } from './VendorStatusBadge';
import { VendorDocumentsPanel } from './VendorDocumentsPanel';
import { VendorActivityTimeline } from './VendorActivityTimeline';
import { ReviewDecisionModal, ReviewDecisionType } from './ReviewDecisionModal';
import { SuspendVendorModal } from './SuspendVendorModal';

export const VendorDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const currentUser = useAuthStore((s) => s.user);
  const pushToast = useToastStore((s) => s.push);

  const [vendor, setVendor] = useState<Vendor | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [decision, setDecision] = useState<ReviewDecisionType | null>(null);
  const [storeTarget, setStoreTarget] = useState<StoreStatus | null>(null);
  const [activating, setActivating] = useState(false);

  const actorName = currentUser?.name ?? 'Operations Admin';

  const loadVendor = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const data = await vendorsService.getById(id);
      setVendor(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load vendor.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadVendor();
  }, [loadVendor]);

  const handleVerifyDoc = async (docId: string) => {
    if (!vendor) return;
    const updated = await vendorsService.verifyDocument(vendor.id, docId, actorName);
    setVendor(updated);
    pushToast('success', 'Document verified.');
  };

  const handleRejectDoc = async (docId: string, reason: string) => {
    if (!vendor) return;
    const updated = await vendorsService.rejectDocument(vendor.id, docId, reason, actorName);
    setVendor(updated);
    pushToast('success', 'Document rejected and logged.');
  };

  const handleDecision = async (type: ReviewDecisionType, reason: string) => {
    if (!vendor) return;
    const updated = await vendorsService.reviewDecision(vendor.id, type, reason, actorName);
    setVendor(updated);
    pushToast('success', `Application updated: ${updated.applicationStatus}`);
  };

  const handleActivateStore = async () => {
    if (!vendor) return;
    setActivating(true);
    try {
      const updated = await vendorsService.activateStore(vendor.id, actorName);
      setVendor(updated);
      pushToast('success', 'Store activated.');
    } catch (err) {
      pushToast('error', err instanceof Error ? err.message : 'Failed to activate store.');
    } finally {
      setActivating(false);
    }
  };

  const handleStoreStatusChange = async (nextStatus: StoreStatus, reason: string) => {
    if (!vendor) return;
    const updated = await vendorsService.changeStoreStatus(
      vendor.id,
      nextStatus,
      reason,
      actorName
    );
    setVendor(updated);
    pushToast('success', `Store status changed to ${nextStatus}.`);
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  if (error || !vendor) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-700">
        <p>{error ?? 'Vendor not found.'}</p>
        <Button size="sm" variant="outline" className="mt-3" onClick={() => navigate('/admin/vendors')}>
          Back to Vendors
        </Button>
      </div>
    );
  }

  const isPendingReview = vendor.applicationStatus === 'Pending Review';
  const isNeedInfo = vendor.applicationStatus === 'Need Information';
  const isApproved = vendor.applicationStatus === 'Approved';
  const allDocsVerified = vendor.documents.every((d) => d.status === 'Verified');

  const handleSimulateReupload = async () => {
    const updated = await vendorsService.simulateReupload(vendor.id);
    setVendor(updated);
    pushToast('success', 'Simulated vendor re-upload: status moved to Pending Review.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={() => navigate('/admin/vendors')}>
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-bold text-primary">{vendor.businessName}</h2>
              <ApplicationStatusBadge status={vendor.applicationStatus} />
              <StoreStatusBadge status={vendor.status} />
            </div>
            <p className="text-xs text-secondary">
              Applied {formatDateTime(vendor.createdAt)}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isApproved && vendor.status !== 'Active' && (
            <Button
              onClick={handleActivateStore}
              loading={activating}
              disabled={!allDocsVerified}
              title={
                allDocsVerified
                  ? 'Activate store'
                  : 'All required documents must be Verified before activating store'
              }
            >
              <CheckCircle2 className="h-4 w-4" />
              Activate Store
            </Button>
          )}
          {vendor.status === 'Active' && (
            <>
              <Button variant="outline" onClick={() => setStoreTarget('Paused')}>
                <PauseCircle className="h-4 w-4" />
                Pause Store
              </Button>
              <Button variant="danger" onClick={() => setStoreTarget('Suspended')}>
                <Ban className="h-4 w-4" />
                Suspend
              </Button>
            </>
          )}
          {vendor.status !== 'Active' && isApproved && (
            <Button variant="outline" onClick={() => setStoreTarget('Active')}>
              <PlayCircle className="h-4 w-4" />
              Reactivate
            </Button>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card className="p-5">
            <h3 className="text-base font-semibold text-primary">Vendor Profile</h3>
            <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <p className="text-xs text-secondary">Owner Name</p>
                <p className="font-medium text-primary">{vendor.ownerName}</p>
              </div>
              <div>
                <p className="text-xs text-secondary">Store Name</p>
                <p className="font-medium text-primary">{vendor.storeName}</p>
              </div>
              <div>
                <p className="text-xs text-secondary">Email (Masked)</p>
                <p className="font-medium text-primary">{maskEmail(vendor.email)}</p>
              </div>
              <div>
                <p className="text-xs text-secondary">Mobile (Masked)</p>
                <p className="font-medium text-primary">{maskMobile(vendor.mobile)}</p>
              </div>
              <div>
                <p className="text-xs text-secondary">City</p>
                <p className="font-medium text-primary">{vendor.city}</p>
              </div>
              <div>
                <p className="text-xs text-secondary">Category</p>
                <p className="font-medium text-primary">{vendor.category}</p>
              </div>
            </div>
          </Card>

          <VendorDocumentsPanel
            documents={vendor.documents}
            onVerify={handleVerifyDoc}
            onReject={handleRejectDoc}
          />
        </div>

        <div className="space-y-6">
          <Card className="p-5">
            <h3 className="text-base font-semibold text-primary">Application Review</h3>
            <p className="mt-1 text-xs text-secondary">
              Transitions: Pending Review → Need Information / Approved / Rejected.
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              <Button
                disabled={!isPendingReview}
                onClick={() => setDecision('approve')}
                title={
                  isPendingReview
                    ? 'Approve application'
                    : 'Only Pending Review applications can be approved'
                }
              >
                Approve Application
              </Button>
              <Button
                variant="outline"
                disabled={!isPendingReview}
                onClick={() => setDecision('need_info')}
                title={
                  isPendingReview
                    ? 'Request more information'
                    : 'Only Pending Review applications can request info'
                }
              >
                Request More Information
              </Button>
              <Button
                variant="danger"
                disabled={!isPendingReview}
                onClick={() => setDecision('reject')}
                title={
                  isPendingReview
                    ? 'Reject application'
                    : 'Only Pending Review applications can be rejected'
                }
              >
                Reject Application
              </Button>
              {isNeedInfo && (
                <Button
                  variant="outline"
                  onClick={handleSimulateReupload}
                  title="Demo/mock helper to simulate vendor re-uploading documents"
                >
                  Simulate vendor re-upload (Demo)
                </Button>
              )}
            </div>
          </Card>

          <VendorActivityTimeline activity={vendor.activity} />
        </div>
      </div>

      <ReviewDecisionModal
        decision={decision}
        vendorName={vendor.businessName}
        onClose={() => setDecision(null)}
        onConfirm={handleDecision}
      />

      <SuspendVendorModal
        targetStatus={storeTarget}
        vendorName={vendor.businessName}
        onClose={() => setStoreTarget(null)}
        onConfirm={handleStoreStatusChange}
      />
    </div>
  );
};

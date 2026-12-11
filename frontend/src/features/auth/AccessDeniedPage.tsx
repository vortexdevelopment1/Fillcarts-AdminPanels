import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { Button } from '../../components/ui';
import { useAuthStore } from './authStore';
import { getDefaultDashboardForRoles } from '../../config/permissions';

export const AccessDeniedPage: React.FC = () => {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);

  const handleGoHome = () => {
    if (user) {
      navigate(getDefaultDashboardForRoles(user.roles));
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <div className="mb-4 rounded-full bg-red-50 p-4 text-red-600">
        <ShieldAlert className="h-10 w-10" />
      </div>
      <p className="text-sm font-semibold uppercase tracking-wider text-red-600">
        403 Forbidden
      </p>
      <h1 className="mt-2 text-2xl font-bold text-primary">Access Denied</h1>
      <p className="mt-2 max-w-md text-sm text-slate-500">
        Your current role permissions do not allow access to this page.
      </p>
      <Button className="mt-6" onClick={handleGoHome}>
        Return to Dashboard
      </Button>
    </div>
  );
};

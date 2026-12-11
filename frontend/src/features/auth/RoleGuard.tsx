import React from 'react';
import { Role } from '../../types';
import { useAuthStore } from './authStore';
import { hasAnyRole } from '../../config/permissions';
import { AccessDeniedPage } from './AccessDeniedPage';

interface RoleGuardProps {
  allowedRoles: Role[];
  children: React.ReactNode;
}

export const RoleGuard: React.FC<RoleGuardProps> = ({
  allowedRoles,
  children,
}) => {
  const user = useAuthStore((s) => s.user);
  if (!user || !hasAnyRole(user.roles, allowedRoles)) {
    return <AccessDeniedPage />;
  }
  return <>{children}</>;
};

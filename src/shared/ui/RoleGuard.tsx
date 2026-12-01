import React from 'react';
import { Navigate } from 'react-router-dom';
import { useRole, UserRole } from '../RoleContext';

interface RoleGuardProps {
  allowedRoles: UserRole[];
  fallbackTo?: string;
  children: React.ReactNode;
}

export const RoleGuard: React.FC<RoleGuardProps> = ({
  allowedRoles,
  fallbackTo = '/',
  children,
}) => {
  const { role } = useRole();
  if (!allowedRoles.includes(role)) {
    return <Navigate to={fallbackTo} replace />;
  }
  return <>{children}</>;
};


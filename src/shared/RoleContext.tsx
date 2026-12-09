import React from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setRole as setSessionRole, UserRole } from '../store/slices/sessionSlice';

export type { UserRole };

export const RoleProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return <>{children}</>;
};

export const useRole = () => {
  const dispatch = useAppDispatch();
  const role = useAppSelector((state) => state.session.role);
  const setRole = (next: UserRole) => {
    dispatch(setSessionRole(next));
  };
  return { role, setRole };
};

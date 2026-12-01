import React, { createContext, useContext, useState } from 'react';

export type UserRole = 'student' | 'professor' | 'ta' | 'it_admin';

interface RoleContextValue {
  role: UserRole;
  setRole: (role: UserRole) => void;
}

const RoleContext = createContext<RoleContextValue | undefined>(undefined);

export const RoleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRoleState] = useState<UserRole>(() => {
    const saved = localStorage.getItem('studysync_active_role');
    return saved === 'professor' || saved === 'ta' || saved === 'student' || saved === 'it_admin'
      ? saved
      : 'student';
  });

  const setRole = (next: UserRole) => {
    setRoleState(next);
    localStorage.setItem('studysync_active_role', next);
  };

  return (
    <RoleContext.Provider value={{ role, setRole }}>
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = () => {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error('useRole must be used within RoleProvider');
  return ctx;
};


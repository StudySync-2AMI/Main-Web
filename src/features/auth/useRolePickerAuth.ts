import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRole, UserRole } from '../../shared/RoleContext';

const ROLE_DEFAULT_EMAILS: Record<UserRole, string> = {
  student: 'kareem.tarek@univ.edu.eg',
  professor: 'ahmed.mansour@univ.edu.eg',
  ta: 'sarah.nabil@univ.edu.eg',
  it_admin: 'it.admin@univ.edu.eg',
};

const resolveLoginRole = (baseRole: UserRole, emailInput: string): UserRole => {
  if (baseRole !== 'professor') return baseRole;
  const normalized = emailInput.trim().toLowerCase();
  if (/(^|[._-])ta([._@-]|$)|sarah|assistant/.test(normalized)) {
    return 'ta';
  }
  return 'professor';
};

export function useRolePickerAuth(t: (path: string) => string) {
  const navigate = useNavigate();
  const { setRole } = useRole();

  const [authTab, setAuthTab] = useState<'login' | 'signup'>('login');
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');

  const [identifier, setIdentifier] = useState(ROLE_DEFAULT_EMAILS.student);
  const [password, setPassword] = useState('studysync2026');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [academicId, setAcademicId] = useState('');
  const [department, setDepartment] = useState('Computer Science');
  const [signupPassword, setSignupPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const navigateByRole = (targetRole: UserRole) => {
    setRole(targetRole);
    if (targetRole === 'student') {
      navigate('/student/campus');
    } else if (targetRole === 'it_admin') {
      navigate('/admin');
    } else {
      navigate('/faculty');
    }
  };

  const handleRoleChangeInForm = (nextRole: UserRole) => {
    setSelectedRole(nextRole);
    setFormError(null);
    setIdentifier(ROLE_DEFAULT_EMAILS[nextRole]);
  };

  const handleAuthTabChange = (nextTab: 'login' | 'signup') => {
    setAuthTab(nextTab);
    setFormError(null);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!identifier.trim() || !password.trim()) {
      setFormError(t('auth.errors.missingCredentials'));
      return;
    }
    navigateByRole(resolveLoginRole(selectedRole, identifier));
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!fullName.trim() || !email.trim() || !signupPassword.trim()) {
      setFormError(t('auth.errors.missingFields'));
      return;
    }
    if (signupPassword.length < 6) {
      setFormError(t('auth.errors.shortPassword'));
      return;
    }
    if (signupPassword !== confirmPassword) {
      setFormError(t('auth.errors.passwordMismatch'));
      return;
    }
    navigateByRole(resolveLoginRole(selectedRole, email));
  };

  return {
    authTab,
    selectedRole,
    identifier,
    setIdentifier,
    password,
    setPassword,
    fullName,
    setFullName,
    email,
    setEmail,
    academicId,
    setAcademicId,
    department,
    setDepartment,
    signupPassword,
    setSignupPassword,
    confirmPassword,
    setConfirmPassword,
    formError,
    navigateByRole,
    handleRoleChangeInForm,
    handleAuthTabChange,
    handleLoginSubmit,
    handleSignupSubmit,
  };
}


import React, { useState } from 'react';
import { ArrowRight, Building2, Eye, EyeOff, Hash, Lock, Mail, User as UserIcon } from 'lucide-react';
import { useSharedLanguage } from '../../shared/LanguageContext';
import { UserRole } from '../../shared/RoleContext';
import { CustomSelect } from '../../shared/ui/CustomSelect';
import { SocialAuthButtons } from './SocialAuthButtons';

interface SignupFormProps {
  selectedRole: UserRole;
  fullName: string;
  setFullName: (val: string) => void;
  academicId: string;
  setAcademicId: (val: string) => void;
  email: string;
  setEmail: (val: string) => void;
  department: string;
  setDepartment: (val: string) => void;
  signupPassword: string;
  setSignupPassword: (val: string) => void;
  confirmPassword: string;
  setConfirmPassword: (val: string) => void;
  inputBaseClass: string;
  onSubmit: (e: React.FormEvent) => void;
  onSocialSignup: (provider: 'google' | 'facebook') => void;
}

export const SignupForm: React.FC<SignupFormProps> = ({
  selectedRole,
  fullName,
  setFullName,
  academicId,
  setAcademicId,
  email,
  setEmail,
  department,
  setDepartment,
  signupPassword,
  setSignupPassword,
  confirmPassword,
  setConfirmPassword,
  inputBaseClass,
  onSubmit,
  onSocialSignup,
}) => {
  const { t } = useSharedLanguage();
  const [showSignupPassword, setShowSignupPassword] = useState(false);

  return (
    <form onSubmit={onSubmit} className="mt-5 space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor="signup-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
            {t('auth.fullName')}
          </label>
          <div className="relative">
            <UserIcon className="w-4 h-4 text-slate-400 absolute left-3.5 rtl:right-3.5 rtl:left-auto top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="signup-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={t('auth.fullNamePlaceholder')}
              className={`${inputBaseClass} pl-10 pr-3.5 rtl:pr-10 rtl:pl-3.5`}
            />
          </div>
        </div>

        <div>
          <label htmlFor="signup-id" className="block text-xs font-semibold text-slate-700 mb-1.5">
            {selectedRole === 'student' ? t('auth.academicId') : t('auth.facultyId')}
          </label>
          <div className="relative">
            <Hash className="w-4 h-4 text-slate-400 absolute left-3.5 rtl:right-3.5 rtl:left-auto top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="signup-id"
              type="text"
              value={academicId}
              onChange={(e) => setAcademicId(e.target.value)}
              placeholder="202401842"
              className={`${inputBaseClass} pl-10 pr-3.5 rtl:pr-10 rtl:pl-3.5 font-mono`}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor="signup-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
            {t('auth.universityEmail')}
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 rtl:right-3.5 rtl:left-auto top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="signup-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@univ.edu.eg"
              className={`${inputBaseClass} pl-10 pr-3.5 rtl:pr-10 rtl:pl-3.5`}
            />
          </div>
        </div>

        <div>
          <label htmlFor="signup-dept" className="block text-xs font-semibold text-slate-700 mb-1.5">
            {t('auth.department')}
          </label>
          <CustomSelect
            id="signup-dept"
            value={department}
            onChange={setDepartment}
            leadingIcon={<Building2 className="w-4 h-4" />}
            buttonClassName="h-11 px-3.5 text-sm font-medium"
            options={[
              { value: 'Computer Science', label: 'Computer Science (CS)' },
              { value: 'Artificial Intelligence', label: 'Artificial Intelligence (AI)' },
              { value: 'Information Systems', label: 'Information Systems (IS)' },
              { value: 'Software Engineering', label: 'Software Engineering (SE)' },
            ]}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label htmlFor="signup-password" className="block text-xs font-semibold text-slate-700 mb-1.5">
            {t('auth.password')}
          </label>
          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 rtl:right-3.5 rtl:left-auto top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="signup-password"
              type={showSignupPassword ? 'text' : 'password'}
              required
              value={signupPassword}
              onChange={(e) => setSignupPassword(e.target.value)}
              placeholder="••••••••"
              className={`${inputBaseClass} pl-10 pr-10 rtl:pr-10 rtl:pl-10`}
            />
            <button
              type="button"
              onClick={() => setShowSignupPassword((v) => !v)}
              aria-label={showSignupPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3 rtl:left-3 rtl:right-auto top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 rounded-md cursor-pointer"
            >
              {showSignupPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div>
          <label htmlFor="signup-confirm" className="block text-xs font-semibold text-slate-700 mb-1.5">
            {t('auth.confirmPassword')}
          </label>
          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 rtl:right-3.5 rtl:left-auto top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="signup-confirm"
              type={showSignupPassword ? 'text' : 'password'}
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className={`${inputBaseClass} pl-10 pr-3.5 rtl:pr-10 rtl:pl-3.5`}
            />
          </div>
        </div>
      </div>

      <div className="pt-2 space-y-3">
        <button
          type="submit"
          className="w-full h-11 px-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-sm shadow-blue-600/20 transition-all cursor-pointer"
        >
          <span>{t('auth.createAndContinue')}</span>
          <ArrowRight className="w-4 h-4 rtl:rotate-180" />
        </button>

        <SocialAuthButtons mode="signup" onSocialAuth={onSocialSignup} />
      </div>
    </form>
  );
};


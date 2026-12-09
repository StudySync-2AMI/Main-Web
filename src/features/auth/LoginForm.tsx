import React, { useState } from 'react';
import { ArrowRight, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { useSharedLanguage } from '../../shared/LanguageContext';
import { SocialAuthButtons } from './SocialAuthButtons';

interface LoginFormProps {
  identifier: string;
  setIdentifier: (val: string) => void;
  password: string;
  setPassword: (val: string) => void;
  inputBaseClass: string;
  onSubmit: (e: React.FormEvent) => void;
  onSocialLogin: (provider: 'google' | 'facebook') => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({
  identifier,
  setIdentifier,
  password,
  setPassword,
  inputBaseClass,
  onSubmit,
  onSocialLogin,
}) => {
  const { t } = useSharedLanguage();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [forgotNotice, setForgotNotice] = useState(false);

  return (
    <form onSubmit={onSubmit} className="mt-5 space-y-4">
      <div>
        <label htmlFor="login-identifier" className="block text-xs font-semibold text-slate-700 mb-1.5">
          {t('auth.emailOrId')}
        </label>
        <div className="relative">
          <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 rtl:right-3.5 rtl:left-auto top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="login-identifier"
            type="text"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="name@univ.edu.eg"
            className={`${inputBaseClass} pl-10 pr-3.5 rtl:pr-10 rtl:pl-3.5`}
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label htmlFor="login-password" className="text-xs font-semibold text-slate-700">
            {t('auth.password')}
          </label>
          <button
            type="button"
            onClick={() => setForgotNotice((v) => !v)}
            className="text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
          >
            {t('auth.forgotPassword')}
          </button>
        </div>
        <div className="relative">
          <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 rtl:right-3.5 rtl:left-auto top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="login-password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className={`${inputBaseClass} pl-10 pr-10 rtl:pr-10 rtl:pl-10`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute right-3 rtl:left-3 rtl:right-auto top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 rounded-md cursor-pointer"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {forgotNotice && (
        <p className="text-xs text-blue-700 bg-blue-50 border border-blue-200 rounded-xl px-3 py-2">
          {t('auth.forgotNotice')}
        </p>
      )}

      <div className="flex items-center justify-between pt-0.5">
        <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          />
          <span>{t('auth.keepSignedIn')}</span>
        </label>
      </div>

      <div className="pt-1 space-y-3">
        <button
          type="submit"
          className="w-full h-11 px-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-sm shadow-blue-600/20 transition-all cursor-pointer"
        >
          <span>{t('auth.signIn')}</span>
          <ArrowRight className="w-4 h-4 rtl:rotate-180" />
        </button>

        <SocialAuthButtons mode="login" onSocialAuth={onSocialLogin} />
      </div>
    </form>
  );
};


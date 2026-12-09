import React, { useState } from 'react';
import { useSharedLanguage } from '../../shared/LanguageContext';

interface SocialAuthButtonsProps {
  mode: 'login' | 'signup';
  onSocialAuth: (provider: 'google' | 'facebook') => void;
}

export const SocialAuthButtons: React.FC<SocialAuthButtonsProps> = ({
  mode,
  onSocialAuth,
}) => {
  const { t } = useSharedLanguage();
  const [loadingProvider, setLoadingProvider] = useState<'google' | 'facebook' | null>(null);

  const handleClick = (provider: 'google' | 'facebook') => {
    setLoadingProvider(provider);
    window.setTimeout(() => {
      setLoadingProvider(null);
      onSocialAuth(provider);
    }, 350);
  };

  const dividerText = mode === 'login' ? t('auth.orSignInWith') : t('auth.orSignUpWith');
  const googleText = mode === 'login' ? t('auth.signInWithGoogle') : t('auth.signUpWithGoogle');
  const facebookText =
    mode === 'login' ? t('auth.signInWithFacebook') : t('auth.signUpWithFacebook');

  return (
    <div className="space-y-3 pt-1">
      <div className="relative flex items-center py-1">
        <div className="flex-grow border-t border-slate-200" />
        <span className="shrink-0 mx-3 text-[11px] font-semibold text-slate-500">
          {dividerText}
        </span>
        <div className="flex-grow border-t border-slate-200" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <button
          type="button"
          disabled={Boolean(loadingProvider)}
          onClick={() => handleClick('google')}
          className="h-11 px-3.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 hover:border-slate-300 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-2xs disabled:opacity-60"
        >
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#EA4335" d="M12 5.04c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.77 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.87 6.16-4.87z" />
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          </svg>
          <span className="truncate">
            {loadingProvider === 'google'
              ? t('auth.connectingProvider', { provider: t('auth.continueGoogle') })
              : googleText}
          </span>
        </button>

        <button
          type="button"
          disabled={Boolean(loadingProvider)}
          onClick={() => handleClick('facebook')}
          className="h-11 px-3.5 bg-[#1877F2] hover:bg-[#166FE5] text-white border border-[#1877F2] rounded-xl font-semibold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-2xs disabled:opacity-60"
        >
          <svg className="w-4 h-4 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
          <span className="truncate">
            {loadingProvider === 'facebook'
              ? t('auth.connectingProvider', { provider: t('auth.continueFacebook') })
              : facebookText}
          </span>
        </button>
      </div>
    </div>
  );
};


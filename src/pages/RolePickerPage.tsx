import React from 'react';
import {
  BookOpenCheck,
  GraduationCap,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { UserRole } from '../shared/RoleContext';
import { useSharedLanguage } from '../shared/LanguageContext';
import { LanguageSwitcher } from '../shared/ui/LanguageSwitcher';
import { ThemeToggle } from '../shared/ui/ThemeToggle';
import { LoginForm } from '../features/auth/LoginForm';
import { SignupForm } from '../features/auth/SignupForm';
import { useRolePickerAuth } from '../features/auth/useRolePickerAuth';

const INPUT_BASE_CLASS =
  'w-full h-11 bg-[var(--bg-paper)]/80 border-2 border-[var(--border-paper)]/30 rounded-xl text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-all focus:outline-none focus:bg-[var(--surface-card)] focus:border-[var(--border-paper)]';

export const RolePickerPage: React.FC = () => {
  const { t } = useSharedLanguage();
  const auth = useRolePickerAuth(t);

  const roleOptions: {
    id: UserRole;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'student', label: t('auth.roles.student'), icon: GraduationCap },
    { id: 'professor', label: t('auth.roles.professor'), icon: BookOpenCheck },
    { id: 'ta', label: t('auth.roles.ta'), icon: Users },
    { id: 'it_admin', label: t('auth.roles.it_admin'), icon: ShieldCheck },
  ];

  return (
    <div className="atelier-page min-h-screen relative flex flex-col selection:bg-[var(--accent-yellow)] selection:text-[var(--ink-primary)]">
      {/* Subtle paper grain overlay */}
      <div
        aria-hidden="true"
        className="atelier-grain pointer-events-none fixed inset-0 opacity-60"
      />

      {/* Top binding rule */}
      <div className="relative z-10 h-1 w-full bg-[var(--border-paper)]" />

      <header className="relative z-20 w-full max-w-5xl mx-auto px-3 sm:px-6 pt-5 pb-2 flex items-center justify-between gap-2 sm:gap-3">
        {/* Scrapbook Desk Brand Label with mini washi tape & brass paperclip */}
        <div className="relative px-2.5 sm:px-3.5 py-1.5 rounded-xl border-2 border-[var(--border-paper)] bg-[var(--surface-card)] shadow-[3px_3px_0px_var(--shadow-anchor)] flex items-center gap-2 sm:gap-2.5 min-w-0">
          <div
            aria-hidden="true"
            className="absolute -top-2.5 -start-2 w-6 sm:w-7 h-2.5 sm:h-3 bg-[#FAF0CB]/95 dark:bg-[#E5BE54]/75 border-y border-amber-600/35 -rotate-12 pointer-events-none shadow-xs"
            style={{
              clipPath:
                'polygon(5% 0%, 95% 0%, 100% 50%, 95% 100%, 5% 100%, 0% 50%)',
            }}
          />
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -top-2.5 end-2 w-3 h-6 pointer-events-none"
          >
            <svg viewBox="0 0 16 36" fill="none" className="w-full h-full">
              <path
                d="M4 4 V22 C4 26 12 26 12 22 V6"
                stroke="#D4A745"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="w-7 h-7 rounded-lg bg-[var(--accent-oxford)] flex items-center justify-center shrink-0">
            <GraduationCap className="w-4 h-4 text-[#FAF6EE]" />
          </div>
          <div className="min-w-0">
            <span className="atelier-serif font-black text-base sm:text-lg text-[var(--ink-primary)] tracking-tight block leading-none truncate">
              {t('auth.brandName')}
            </span>
            <span className="hidden sm:block text-[10px] font-semibold text-[var(--ink-muted)] mt-0.5 truncate">
              {t('auth.brandSubtitle')}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <ThemeToggle />
          <LanguageSwitcher />
        </div>
      </header>

      <main className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-3 sm:px-6 py-6 sm:py-10 flex items-center justify-center">
        <section className="relative w-full max-w-xl atelier-card rounded-2xl p-4 sm:p-8">
          {/* Single subtle washi tape accent on card corner */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -top-2.5 end-8 w-14 h-4 bg-[#E86A46]/30 border-y border-[#E86A46]/50 rotate-2 pointer-events-none"
            style={{
              clipPath:
                'polygon(4% 0%, 96% 0%, 100% 50%, 96% 100%, 4% 100%, 0% 50%)',
            }}
          />

          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b-2 border-dashed border-[var(--border-paper)]/20">
            <div>
              <span className="atelier-stamp text-[var(--accent-terracotta)] bg-[var(--accent-yellow)] inline-block mb-2">
                {t('auth.brandSubtitle')}
              </span>
              <h1 className="atelier-serif text-2xl sm:text-3xl font-black text-[var(--ink-primary)] tracking-tight">
                {auth.authTab === 'login'
                  ? t('auth.welcomeBack')
                  : t('auth.createAccountTitle')}
              </h1>
              <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mt-1">
                {auth.authTab === 'login'
                  ? t('auth.signInSubtitle')
                  : t('auth.signUpSubtitle')}
              </p>
            </div>

            <div
              role="tablist"
              aria-label={t('auth.authModeLabel')}
              className="grid grid-cols-2 p-1 bg-[var(--surface-subtle)] rounded-xl text-xs font-bold border-2 border-[var(--border-paper)] shrink-0 self-stretch sm:self-start"
            >
              {(['login', 'signup'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={auth.authTab === tab}
                  onClick={() => auth.handleAuthTabChange(tab)}
                  className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                    auth.authTab === tab
                      ? 'bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-[2px_2px_0px_var(--shadow-anchor)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {t(tab === 'login' ? 'auth.signIn' : 'auth.signUp')}
                </button>
              ))}
            </div>
          </div>

          {/* Academic Role Selector */}
          <div className="pt-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-secondary)]">
                {t('auth.academicRole')}
              </span>
              {auth.selectedRole === 'student' && (
                <div className="inline-flex items-center bg-[var(--surface-subtle)] p-0.5 rounded-lg border border-[var(--border-paper)]/40 text-[11px]">
                  {(['campus', 'sis'] as const).map((target) => (
                    <button
                      key={target}
                      type="button"
                      onClick={() => auth.setStudentTarget(target)}
                      className={`px-2.5 py-1 rounded-md font-bold transition-all cursor-pointer ${
                        auth.studentTarget === target
                          ? 'bg-[var(--surface-card)] text-[var(--ink-primary)] shadow-2xs'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {t(target === 'campus' ? 'auth.campusHub' : 'auth.sisPortal')}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {roleOptions.map((r) => {
                const Icon = r.icon;
                const active = auth.selectedRole === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => auth.handleRoleChangeInForm(r.id)}
                    className={`h-10 px-2.5 sm:px-3 rounded-xl border-2 text-xs font-bold flex items-center justify-center gap-1.5 sm:gap-2 transition-all cursor-pointer ${
                      active
                        ? 'bg-[var(--accent-yellow)] text-[var(--ink-primary)] border-[var(--border-paper)] shadow-[2px_2px_0px_var(--shadow-anchor)]'
                        : 'bg-[var(--bg-paper)]/60 text-[var(--ink-secondary)] border-[var(--border-paper)]/25 hover:border-[var(--border-paper)]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0 text-[var(--accent-oxford)]" />
                    <span className="truncate">{r.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {auth.formError && (
            <div
              role="alert"
              className="mt-4 p-3 bg-[#F8D6C0]/70 dark:bg-[#E76F51]/20 border-2 border-[var(--accent-terracotta)] rounded-xl text-xs font-bold text-[var(--accent-terracotta)]"
            >
              {auth.formError}
            </div>
          )}

          {auth.authTab === 'login' ? (
            <LoginForm
              identifier={auth.identifier}
              setIdentifier={auth.setIdentifier}
              password={auth.password}
              setPassword={auth.setPassword}
              inputBaseClass={INPUT_BASE_CLASS}
              onSubmit={auth.handleLoginSubmit}
              onSsoContinue={() => auth.navigateByRole(auth.selectedRole)}
            />
          ) : (
            <SignupForm
              selectedRole={auth.selectedRole}
              fullName={auth.fullName}
              setFullName={auth.setFullName}
              academicId={auth.academicId}
              setAcademicId={auth.setAcademicId}
              email={auth.email}
              setEmail={auth.setEmail}
              department={auth.department}
              setDepartment={auth.setDepartment}
              signupPassword={auth.signupPassword}
              setSignupPassword={auth.setSignupPassword}
              confirmPassword={auth.confirmPassword}
              setConfirmPassword={auth.setConfirmPassword}
              inputBaseClass={INPUT_BASE_CLASS}
              onSubmit={auth.handleSignupSubmit}
            />
          )}
        </section>
      </main>
    </div>
  );
};

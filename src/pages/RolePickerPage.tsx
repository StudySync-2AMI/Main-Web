import React from 'react';
import { BookOpenCheck, GraduationCap, ShieldCheck, Users } from 'lucide-react';
import { UserRole } from '../shared/RoleContext';
import { useSharedLanguage } from '../shared/LanguageContext';
import { LanguageSwitcher } from '../shared/ui/LanguageSwitcher';
import { LoginForm } from '../features/auth/LoginForm';
import { SignupForm } from '../features/auth/SignupForm';
import { QuickDemoPanel } from '../features/auth/QuickDemoPanel';
import { useRolePickerAuth } from '../features/auth/useRolePickerAuth';

const INPUT_BASE_CLASS =
  'w-full h-11 bg-slate-50/70 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:outline-none focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10';

export const RolePickerPage: React.FC = () => {
  const { t } = useSharedLanguage();
  const auth = useRolePickerAuth(t);

  const roleOptions: { id: UserRole; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'student', label: t('auth.roles.student'), icon: GraduationCap },
    { id: 'professor', label: t('auth.roles.professor'), icon: BookOpenCheck },
    { id: 'ta', label: t('auth.roles.ta'), icon: Users },
    { id: 'it_admin', label: t('auth.roles.it_admin'), icon: ShieldCheck },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] relative flex flex-col selection:bg-blue-100 selection:text-blue-900">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-blue-50/80 via-slate-50/40 to-transparent"
      />

      <header className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm shadow-blue-600/20">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-extrabold text-lg text-slate-900 tracking-tight block leading-none">
              {t('auth.brandName')}
            </span>
            <span className="text-[11px] font-medium text-slate-500 mt-0.5 block">
              {t('auth.brandSubtitle')}
            </span>
          </div>
        </div>

        <LanguageSwitcher />
      </header>

      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 md:py-10 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <section className="lg:col-span-7 bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8 shadow-sm shadow-slate-200/60">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
              <div>
                <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  {auth.authTab === 'login' ? t('auth.welcomeBack') : t('auth.createAccountTitle')}
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                  {auth.authTab === 'login' ? t('auth.signInSubtitle') : t('auth.signUpSubtitle')}
                </p>
              </div>

              <div
                role="tablist"
                aria-label={t('auth.authModeLabel')}
                className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl text-xs font-semibold border border-slate-200/70 shrink-0 self-start sm:self-auto"
              >
                {(['login', 'signup'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={auth.authTab === tab}
                    onClick={() => auth.handleAuthTabChange(tab)}
                    className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
                      auth.authTab === tab
                        ? 'bg-white text-slate-900 shadow-xs font-bold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t(tab === 'login' ? 'auth.signIn' : 'auth.signUp')}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {t('auth.academicRole')}
                </span>
                {auth.selectedRole === 'student' && (
                  <div className="inline-flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200/80 text-[11px]">
                    {(['campus', 'sis'] as const).map((target) => (
                      <button
                        key={target}
                        type="button"
                        onClick={() => auth.setStudentTarget(target)}
                        className={`px-2.5 py-1 rounded-md font-semibold transition-all cursor-pointer ${
                          auth.studentTarget === target
                            ? 'bg-white text-blue-700 shadow-2xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {t(target === 'campus' ? 'auth.campusHub' : 'auth.sisPortal')}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {roleOptions.map((r) => {
                  const Icon = r.icon;
                  const active = auth.selectedRole === r.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => auth.handleRoleChangeInForm(r.id)}
                      className={`h-10 px-3 rounded-xl border text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                        active
                          ? 'bg-blue-50/80 text-blue-700 border-blue-300 ring-2 ring-blue-600/10'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:border-slate-300'
                      }`}
                    >
                      <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-blue-600' : 'text-slate-400'}`} />
                      <span className="truncate">{r.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {auth.formError && (
              <div
                role="alert"
                className="mt-4 p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs font-semibold text-rose-700"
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

          <QuickDemoPanel onSelectPersona={auth.navigateByRole} />
        </div>
      </main>
    </div>
  );
};

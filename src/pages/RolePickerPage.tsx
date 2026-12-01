import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpenCheck, Globe, GraduationCap, ShieldCheck, Users } from 'lucide-react';
import { useRole, UserRole } from '../shared/RoleContext';
import { useSharedLanguage } from '../shared/LanguageContext';
import { LoginForm } from '../features/auth/LoginForm';
import { SignupForm } from '../features/auth/SignupForm';
import { QuickDemoPanel } from '../features/auth/QuickDemoPanel';

export const RolePickerPage: React.FC = () => {
  const navigate = useNavigate();
  const { setRole } = useRole();
  const { language, setLanguage, t } = useSharedLanguage();

  const [authTab, setAuthTab] = useState<'login' | 'signup'>('login');
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [studentTarget, setStudentTarget] = useState<'campus' | 'sis'>('campus');

  const [identifier, setIdentifier] = useState('kareem.tarek@univ.edu.eg');
  const [password, setPassword] = useState('studysync2026');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [academicId, setAcademicId] = useState('');
  const [department, setDepartment] = useState('Computer Science');
  const [signupPassword, setSignupPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const navigateByRole = (targetRole: UserRole, targetStudentPortal?: 'campus' | 'sis') => {
    setRole(targetRole);
    if (targetRole === 'student') {
      navigate((targetStudentPortal || studentTarget) === 'sis' ? '/student/sis' : '/student/campus');
    } else if (targetRole === 'it_admin') {
      navigate('/admin');
    } else {
      navigate('/faculty');
    }
  };

  const handleRoleChangeInForm = (nextRole: UserRole) => {
    setSelectedRole(nextRole);
    setFormError(null);
    if (nextRole === 'student') setIdentifier('kareem.tarek@univ.edu.eg');
    else if (nextRole === 'professor') setIdentifier('ahmed.mansour@univ.edu.eg');
    else if (nextRole === 'it_admin') setIdentifier('it.admin@univ.edu.eg');
    else setIdentifier('sarah.nabil@univ.edu.eg');
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!identifier.trim() || !password.trim()) {
      setFormError(t('auth.errors.missingCredentials'));
      return;
    }
    navigateByRole(selectedRole);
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
    navigateByRole(selectedRole);
  };

  const inputBaseClass =
    'w-full h-11 bg-slate-50/70 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:outline-none focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10';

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
              StudySync
            </span>
            <span className="text-[11px] font-medium text-slate-500 mt-0.5 block">
              University Academic & Campus Platform
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-semibold border border-slate-200 shadow-2xs transition-colors cursor-pointer"
        >
          <Globe className="w-3.5 h-3.5 text-slate-500" />
          <span>{t('ui.pages_RolePickerPage.switch_language')}</span>
        </button>
      </header>

      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 md:py-10 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <section className="lg:col-span-7 bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8 shadow-sm shadow-slate-200/60">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
              <div>
                <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  {authTab === 'login' ? t('auth.welcomeBack') : t('auth.createAccountTitle')}
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                  {authTab === 'login' ? t('auth.signInSubtitle') : t('auth.signUpSubtitle')}
                </p>
              </div>

              <div
                role="tablist"
                aria-label={t('auth.authModeLabel')}
                className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl text-xs font-semibold border border-slate-200/70 shrink-0 self-start sm:self-auto"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={authTab === 'login'}
                  onClick={() => {
                    setAuthTab('login');
                    setFormError(null);
                  }}
                  className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
                    authTab === 'login'
                      ? 'bg-white text-slate-900 shadow-xs font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t('auth.signIn')}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={authTab === 'signup'}
                  onClick={() => {
                    setAuthTab('signup');
                    setFormError(null);
                  }}
                  className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
                    authTab === 'signup'
                      ? 'bg-white text-slate-900 shadow-xs font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t('auth.signUp')}
                </button>
              </div>
            </div>

            <div className="pt-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {t('auth.academicRole')}
                </span>
                {selectedRole === 'student' && (
                  <div className="inline-flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200/80 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setStudentTarget('campus')}
                      className={`px-2.5 py-1 rounded-md font-semibold transition-all cursor-pointer ${
                        studentTarget === 'campus'
                          ? 'bg-white text-blue-700 shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {t('auth.campusHub')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setStudentTarget('sis')}
                      className={`px-2.5 py-1 rounded-md font-semibold transition-all cursor-pointer ${
                        studentTarget === 'sis'
                          ? 'bg-white text-blue-700 shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {t('auth.sisPortal')}
                    </button>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { id: 'student' as UserRole, label: t('auth.roles.student'), icon: GraduationCap },
                  { id: 'professor' as UserRole, label: t('auth.roles.professor'), icon: BookOpenCheck },
                  { id: 'ta' as UserRole, label: t('auth.roles.ta'), icon: Users },
                  { id: 'it_admin' as UserRole, label: t('auth.roles.it_admin'), icon: ShieldCheck },
                ].map((r) => {
                  const Icon = r.icon;
                  const active = selectedRole === r.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => handleRoleChangeInForm(r.id)}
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

            {formError && (
              <div
                role="alert"
                className="mt-4 p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs font-semibold text-rose-700"
              >
                {formError}
              </div>
            )}

            {authTab === 'login' ? (
              <LoginForm
                identifier={identifier}
                setIdentifier={setIdentifier}
                password={password}
                setPassword={setPassword}
                inputBaseClass={inputBaseClass}
                onSubmit={handleLoginSubmit}
                onSsoContinue={() => navigateByRole(selectedRole)}
              />
            ) : (
              <SignupForm
                selectedRole={selectedRole}
                fullName={fullName}
                setFullName={setFullName}
                academicId={academicId}
                setAcademicId={setAcademicId}
                email={email}
                setEmail={setEmail}
                department={department}
                setDepartment={setDepartment}
                signupPassword={signupPassword}
                setSignupPassword={setSignupPassword}
                confirmPassword={confirmPassword}
                setConfirmPassword={setConfirmPassword}
                inputBaseClass={inputBaseClass}
                onSubmit={handleSignupSubmit}
              />
            )}
          </section>

          <QuickDemoPanel onSelectPersona={navigateByRole} />
        </div>
      </main>
    </div>
  );
};

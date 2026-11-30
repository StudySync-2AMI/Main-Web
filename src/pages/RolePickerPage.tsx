import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  BookOpenCheck,
  Users,
  Globe,
  Eye,
  EyeOff,
  ArrowRight,
  MessageSquare,
  FileText,
  FlaskConical,
  Mail,
  Lock,
  User as UserIcon,
  Hash,
  Building2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useRole, UserRole } from '../shared/RoleContext';
import { useSharedLanguage } from '../shared/LanguageContext';

export const RolePickerPage: React.FC = () => {
  const navigate = useNavigate();
  const { setRole } = useRole();
  const { language, setLanguage } = useSharedLanguage();
  const isAr = language === 'ar';

  const [authTab, setAuthTab] = useState<'login' | 'signup'>('login');
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [studentTarget, setStudentTarget] = useState<'campus' | 'sis'>('campus');

  // Login form state
  const [identifier, setIdentifier] = useState('kareem.tarek@univ.edu.eg');
  const [password, setPassword] = useState('studysync2026');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [forgotNotice, setForgotNotice] = useState(false);

  // Signup form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [academicId, setAcademicId] = useState('');
  const [department, setDepartment] = useState('Computer Science');
  const [signupPassword, setSignupPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const navigateByRole = (targetRole: UserRole, targetStudentPortal?: 'campus' | 'sis') => {
    setRole(targetRole);
    if (targetRole === 'student') {
      navigate((targetStudentPortal || studentTarget) === 'sis' ? '/student/sis' : '/student/campus');
    } else {
      navigate('/faculty');
    }
  };

  const handleRoleChangeInForm = (nextRole: UserRole) => {
    setSelectedRole(nextRole);
    setFormError(null);
    if (nextRole === 'student') setIdentifier('kareem.tarek@univ.edu.eg');
    else if (nextRole === 'professor') setIdentifier('ahmed.mansour@univ.edu.eg');
    else setIdentifier('sarah.nabil@univ.edu.eg');
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!identifier.trim() || !password.trim()) {
      setFormError(
        isAr
          ? 'يرجى إدخال البريد الجامعي وكلمة المرور.'
          : 'Please enter your university email/ID and password.'
      );
      return;
    }
    navigateByRole(selectedRole);
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!fullName.trim() || !email.trim() || !signupPassword.trim()) {
      setFormError(
        isAr ? 'يرجى استكمال جميع الحقول المطلوبة.' : 'Please fill in all required fields.'
      );
      return;
    }
    if (signupPassword.length < 6) {
      setFormError(
        isAr
          ? 'يجب أن تكون كلمة المرور 6 أحرف على الأقل.'
          : 'Password must be at least 6 characters.'
      );
      return;
    }
    if (signupPassword !== confirmPassword) {
      setFormError(isAr ? 'كلمتا المرور غير متطابقتين.' : 'Passwords do not match.');
      return;
    }
    navigateByRole(selectedRole);
  };

  const testRoles: {
    id: string;
    role: UserRole;
    studentPortal?: 'campus' | 'sis';
    initials: string;
    name: string;
    nameAr: string;
    roleTag: string;
    roleTagAr: string;
    portal: string;
    portalAr: string;
    icon: React.ComponentType<{ className?: string }>;
    avatarClass: string;
    pillClass: string;
  }[] = [
      {
        id: 'test-student-campus',
        role: 'student',
        studentPortal: 'campus',
        initials: 'KT',
        name: 'Kareem Tarek',
        nameAr: 'كريم طارق',
        roleTag: 'Student',
        roleTagAr: 'طالب',
        portal: 'Campus Hub • Chats, AI Co-Pilot & Labs',
        portalAr: 'المجتمع • المحادثات والمساعد الذكي',
        icon: MessageSquare,
        avatarClass: 'bg-blue-600 text-white',
        pillClass: 'bg-blue-50 text-blue-700 border-blue-200/80',
      },
      {
        id: 'test-student-sis',
        role: 'student',
        studentPortal: 'sis',
        initials: 'KT',
        name: 'Kareem Tarek',
        nameAr: 'كريم طارق',
        roleTag: 'Student',
        roleTagAr: 'طالب',
        portal: 'SIS Portal • Registration, Fawry & Grades',
        portalAr: 'ابن الهيثم • التسجيل، فوري والدرجات',
        icon: FileText,
        avatarClass: 'bg-cyan-600 text-white',
        pillClass: 'bg-cyan-50 text-cyan-700 border-cyan-200/80',
      },
      {
        id: 'test-prof',
        role: 'professor',
        initials: 'AM',
        name: 'Prof. Ahmed Mansour',
        nameAr: 'أ.د. أحمد منصور',
        roleTag: 'Professor',
        roleTagAr: 'دكتور',
        portal: 'Faculty Gate • Grading, Risk & Advising',
        portalAr: 'بوابة الأساتذة • الدرجات والإرشاد',
        icon: BookOpenCheck,
        avatarClass: 'bg-violet-600 text-white',
        pillClass: 'bg-violet-50 text-violet-700 border-violet-200/80',
      },
      {
        id: 'test-ta',
        role: 'ta',
        initials: 'SN',
        name: 'Eng. Sarah Nabil',
        nameAr: 'م. سارة نبيل',
        roleTag: 'TA',
        roleTagAr: 'معيد',
        portal: 'Faculty Gate • Labs, Attendance & Q&A',
        portalAr: 'الهيئة المعاونة • المعامل والمنتدى',
        icon: Users,
        avatarClass: 'bg-emerald-600 text-white',
        pillClass: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
      },
    ];

  const inputBaseClass =
    'w-full h-11 bg-slate-50/70 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:outline-none focus:bg-white focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10';

  return (
    <div className="min-h-screen bg-[#f8fafc] relative flex flex-col selection:bg-blue-100 selection:text-blue-900">
      {/* Subtle ambient background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full bg-gradient-to-b from-blue-100/50 via-indigo-50/30 to-transparent blur-3xl" />
      </div>

      {/* Top Navigation */}
      <header className="relative z-10 h-16 bg-white/80 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-extrabold text-sm flex items-center justify-center shadow-sm shadow-blue-600/20">
            SS
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-900 text-base tracking-tight leading-none">
                StudySync
              </span>
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-200/70">
                {isAr ? 'خريف ٢٠٢٦' : 'Fall 2026'}
              </span>
            </div>
            <span className="text-xs text-slate-500 block mt-0.5 leading-none">
              {isAr ? 'المنظومة الجامعية الموحدة' : 'Unified University Workspace'}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setLanguage(isAr ? 'en' : 'ar')}
          className="inline-flex items-center gap-2 h-9 px-3.5 rounded-xl text-xs font-semibold bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 shadow-2xs transition-colors cursor-pointer"
        >
          <Globe className="w-3.5 h-3.5 text-slate-500" />
          <span>{isAr ? 'English' : 'العربية'}</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
        <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* PRIMARY HERO: Auth Card (7 cols) */}
          <section className="lg:col-span-7 bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8 shadow-sm shadow-slate-200/60">
            {/* Header + Segmented Tabs */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
              <div>
                <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  {authTab === 'login'
                    ? isAr
                      ? 'مرحباً بعودتك'
                      : 'Welcome back'
                    : isAr
                      ? 'إنشاء حساب جامعي'
                      : 'Create your account'}
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                  {authTab === 'login'
                    ? isAr
                      ? 'سجّل الدخول ببريدك الجامعي للوصول إلى بوابتك.'
                      : 'Sign in with your university credentials to continue.'
                    : isAr
                      ? 'فعّل حسابك الأكاديمي للوصول للمقررات والخدمات.'
                      : 'Activate your academic profile for courses and campus tools.'}
                </p>
              </div>

              <div
                role="tablist"
                aria-label={isAr ? 'وضع المصادقة' : 'Authentication mode'}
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
                  className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${authTab === 'login'
                      ? 'bg-white text-slate-900 shadow-xs font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                    }`}
                >
                  {isAr ? 'تسجيل الدخول' : 'Sign In'}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={authTab === 'signup'}
                  onClick={() => {
                    setAuthTab('signup');
                    setFormError(null);
                  }}
                  className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${authTab === 'signup'
                      ? 'bg-white text-slate-900 shadow-xs font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                    }`}
                >
                  {isAr ? 'حساب جديد' : 'Sign Up'}
                </button>
              </div>
            </div>

            {/* Role Selector */}
            <div className="pt-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {isAr ? 'الصفة الأكاديمية' : 'Academic Role'}
                </span>
                {selectedRole === 'student' && (
                  <div className="inline-flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200/80 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setStudentTarget('campus')}
                      className={`px-2.5 py-1 rounded-md font-semibold transition-all cursor-pointer ${studentTarget === 'campus'
                          ? 'bg-white text-blue-700 shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                        }`}
                    >
                      {isAr ? 'المجتمع (Hub)' : 'Campus Hub'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setStudentTarget('sis')}
                      className={`px-2.5 py-1 rounded-md font-semibold transition-all cursor-pointer ${studentTarget === 'sis'
                          ? 'bg-white text-blue-700 shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                        }`}
                    >
                      {isAr ? 'ابن الهيثم (SIS)' : 'SIS Portal'}
                    </button>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: 'student' as UserRole, label: isAr ? 'طالب' : 'Student', icon: GraduationCap },
                  { id: 'professor' as UserRole, label: isAr ? 'دكتور' : 'Professor', icon: BookOpenCheck },
                  { id: 'ta' as UserRole, label: isAr ? 'معيد' : 'TA', icon: Users },
                ].map((r) => {
                  const Icon = r.icon;
                  const active = selectedRole === r.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => handleRoleChangeInForm(r.id)}
                      className={`h-10 px-3 rounded-xl border text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${active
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

            {/* Forms */}
            {authTab === 'login' ? (
              <form onSubmit={handleLoginSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="login-identifier"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {isAr ? 'البريد الجامعي أو الرقم الأكاديمي' : 'University Email or Academic ID'}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 rtl:right-3.5 rtl:left-auto top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="login-identifier"
                      type="text"
                      required
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="name@univ.edu.eg"
                      className={`${inputBaseClass} pl-10 pr-3.5 rtl:pr-10 rtl:pl-3.5`}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="login-password"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      {isAr ? 'كلمة المرور' : 'Password'}
                    </label>
                    <button
                      type="button"
                      onClick={() => setForgotNotice((v) => !v)}
                      className="text-xs text-blue-600 hover:text-blue-700 hover:underline font-semibold cursor-pointer"
                    >
                      {isAr ? 'نسيت كلمة المرور؟' : 'Forgot password?'}
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 rtl:right-3.5 rtl:left-auto top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={`${inputBaseClass} pl-10 pr-11 rtl:pr-10 rtl:pl-11`}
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
                  <p className="text-xs bg-blue-50 border border-blue-200/80 text-blue-800 px-3.5 py-2.5 rounded-xl">
                    {isAr
                      ? 'في وضع المعاينة، يمكنك استخدام أزرار الدخول السريع للأدوار على اليسار أو أي كلمة مرور.'
                      : 'In prototype mode, you can use any password or pick a persona from the Role Sandbox.'}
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
                    <span>{isAr ? 'ابقني مسجلاً على هذا الجهاز' : 'Keep me signed in for 30 days'}</span>
                  </label>
                </div>

                <div className="pt-1 space-y-3">
                  <button
                    type="submit"
                    className="w-full h-11 px-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-sm shadow-blue-600/20 transition-all cursor-pointer"
                  >
                    <span>{isAr ? 'تسجيل الدخول' : 'Sign In'}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                  </button>

                  <div className="relative flex items-center py-1">
                    <div className="flex-grow border-t border-slate-200" />
                    <span className="shrink-0 mx-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {isAr ? 'أو' : 'or'}
                    </span>
                    <div className="flex-grow border-t border-slate-200" />
                  </div>

                  <button
                    type="button"
                    onClick={() => navigateByRole(selectedRole)}
                    className="w-full h-11 px-4 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl font-semibold text-sm flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4 text-blue-600" />
                    <span>
                      {isAr
                        ? 'المتابعة عبر الدخول الموحد للجامعة (SSO)'
                        : 'Continue with University SSO'}
                    </span>
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleSignupSubmit} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="signup-name"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      {isAr ? 'الاسم الكامل' : 'Full Name'}
                    </label>
                    <div className="relative">
                      <UserIcon className="w-4 h-4 text-slate-400 absolute left-3.5 rtl:right-3.5 rtl:left-auto top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="signup-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={isAr ? 'كريم طارق المصري' : 'Kareem Tarek'}
                        className={`${inputBaseClass} pl-10 pr-3.5 rtl:pr-10 rtl:pl-3.5`}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="signup-id"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      {selectedRole === 'student'
                        ? isAr
                          ? 'الرقم الأكاديمي'
                          : 'Academic ID'
                        : isAr
                          ? 'الرقم الوظيفي'
                          : 'Faculty ID'}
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
                    <label
                      htmlFor="signup-email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      {isAr ? 'البريد الجامعي' : 'University Email'}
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
                    <label
                      htmlFor="signup-dept"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      {isAr ? 'القسم العلمي' : 'Department'}
                    </label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 rtl:right-3.5 rtl:left-auto top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        id="signup-dept"
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        className={`${inputBaseClass} pl-10 pr-3.5 rtl:pr-10 rtl:pl-3.5 font-medium`}
                      >
                        <option value="Computer Science">Computer Science (CS)</option>
                        <option value="Artificial Intelligence">Artificial Intelligence (AI)</option>
                        <option value="Information Systems">Information Systems (IS)</option>
                        <option value="Software Engineering">Software Engineering (SE)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="signup-password"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      {isAr ? 'كلمة المرور' : 'Password'}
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
                    <label
                      htmlFor="signup-confirm"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      {isAr ? 'تأكيد كلمة المرور' : 'Confirm Password'}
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

                <button
                  type="submit"
                  className="w-full h-11 px-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-sm shadow-blue-600/20 transition-all cursor-pointer mt-2"
                >
                  <span>{isAr ? 'إنشاء الحساب والدخول' : 'Create Account & Continue'}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </button>
              </form>
            )}
          </section>

          {/* SECONDARY RAIL: Role Sandbox / Quick Testing (5 cols) */}
          <aside className="lg:col-span-5 space-y-4">
            <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-sm border border-slate-800 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/20 border border-blue-400/30 flex items-center justify-center">
                    <FlaskConical className="w-4 h-4 text-blue-300" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-white leading-tight">
                      {isAr ? 'بيئة اختبار الأدوار' : 'Role Testing Sandbox'}
                    </h2>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {isAr ? 'دخول فوري ببيانات تجريبية' : '1-click persona switcher'}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-white/10 text-slate-200 px-2.5 py-1 rounded-full border border-white/10">
                  <Sparkles className="w-3 h-3 text-blue-300" />
                  Demo
                </span>
              </div>

              <div className="space-y-2.5">
                {testRoles.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigateByRole(item.role, item.studentPortal)}
                      className="w-full p-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 hover:border-blue-400/50 transition-all flex items-center justify-between gap-3 text-left rtl:text-right cursor-pointer group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-xl font-bold text-xs flex items-center justify-center shrink-0 shadow-xs ${item.avatarClass}`}
                        >
                          {item.initials}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-white group-hover:text-blue-200 truncate">
                              {isAr ? item.nameAr : item.name}
                            </span>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${item.pillClass}`}
                            >
                              {isAr ? item.roleTagAr : item.roleTag}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-0.5">
                            <Icon className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                            <span className="truncate">{isAr ? item.portalAr : item.portal}</span>
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-blue-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-all shrink-0 rtl:rotate-180" />
                    </button>
                  );
                })}
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed pt-1 border-t border-white/10">
                {isAr
                  ? 'يعكس كل حساب صلاحيات البوابة الفعلية (الطالب، الدكتور، المعيد) مع بيانات مترابطة.'
                  : 'Each persona opens its live workspace with interconnected academic records across Student & Faculty portals.'}
              </p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

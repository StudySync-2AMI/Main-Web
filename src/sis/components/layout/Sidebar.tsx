import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Bot,
  UserCheck2,
  CalendarCheck2,
  Award, 
  Compass, 
  ChevronRight,
  ChevronLeft,
  FileText,
  GraduationCap,
  CreditCard,
  Building2,
  BookPlus,
  HelpCircle,
  X
} from 'lucide-react';
import { mockStudentProfile } from '../../data/sisData';
import { useTranslation } from '../../context/LanguageContext';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen = false, onClose }) => {
  const { t, language, dir } = useTranslation();

  const navItems = [
    { to: '/student/sis', label: t('nav.dashboard'), icon: LayoutDashboard },
    { to: '/student/sis/ai-advisor', label: t('nav.aiAdvisor'), icon: Bot },
    { to: '/student/sis/registration', label: t('nav.registration'), icon: BookPlus, badge: 'Open' },
    { to: '/student/sis/attendance', label: t('nav.attendance'), icon: CalendarCheck2, alert: true },
    { to: '/student/sis/year-work', label: t('nav.yearWork'), icon: Award },
    { to: '/student/sis/exam-schedule', label: t('nav.examSchedule'), icon: FileText },
    { to: '/student/sis/payments', label: t('nav.payments'), icon: CreditCard },
    { to: '/student/sis/transcript', label: t('nav.transcripts'), icon: Award },
    { to: '/student/sis/departments', label: t('nav.departments'), icon: Building2 },
    { to: '/student/sis/graduation', label: t('nav.graduation'), icon: Compass },
    { to: '/student/sis/requests', label: t('nav.requests'), icon: FileText },
    { to: '/student/sis/inquiries', label: language === 'ar' ? 'الاستفسارات الرسمية' : 'Official Q&A', icon: HelpCircle },
    { to: '/student/sis/profile', label: t('nav.profile'), icon: UserCheck2 },
  ];

  const displayName = language === 'ar' ? mockStudentProfile.fullNameAr : mockStudentProfile.fullName;

  const sidebarContent = (
    <aside className="w-60 bg-white text-slate-700 flex flex-col h-full border-r rtl:border-r-0 rtl:border-l border-slate-200 shrink-0">
      {/* Mobile Header */}
      <div className="lg:hidden px-4 py-3 border-b border-slate-200 flex items-center justify-between">
        <span className="font-bold text-sm text-slate-900">{t('common.portalName')}</span>
        <button
          type="button"
          onClick={onClose}
          className="p-1 text-slate-500 hover:text-slate-900 rounded-lg"
          aria-label="Close menu"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 py-3 px-2.5 space-y-0.5 overflow-y-auto">
        <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-2.5 mb-1.5">
          {t('nav.academicGate')}
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/student/sis'}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center justify-between px-2.5 py-2 rounded-lg text-[13px] transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 font-semibold'
                    : 'text-slate-600 font-medium hover:bg-slate-100 hover:text-slate-900'
                }`
              }
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </div>
              {item.badge && (
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                  {item.badge}
                </span>
              )}
              {item.alert && (
                <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
              )}
            </NavLink>
          );
        })}

        <div className="pt-4 mt-2 border-t border-slate-100">
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-2.5 mb-1.5">
            {t('nav.social')}
          </div>

          <a
            href="/student/campus"
            
            className="group flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium text-slate-700 bg-slate-50 hover:bg-blue-50 hover:text-blue-700 transition-colors border border-slate-200"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <GraduationCap className="w-4 h-4 text-blue-600 shrink-0" />
              <div className="min-w-0">
                <span className="block font-semibold truncate">{t('nav.campusHub')}</span>
                <span className="text-[10px] text-slate-500 block truncate">{t('nav.campusDesc')}</span>
              </div>
            </div>
            {dir === 'rtl' ? (
              <ChevronLeft className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            )}
          </a>
        </div>
      </div>

      {/* Student ID Footer */}
      <div className="p-2.5 border-t border-slate-200 bg-slate-50/60">
        <Link
          to="/student/sis/profile"
          onClick={onClose}
          className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-white transition-colors group border border-transparent hover:border-slate-200"
        >
          <img
            src={mockStudentProfile.avatar}
            alt={displayName}
            className="w-8 h-8 rounded-lg object-cover ring-1 ring-slate-200 shrink-0"
          />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-slate-900 truncate">{displayName}</p>
            <p className="text-[11px] text-slate-500 truncate font-mono">
              ID: {mockStudentProfile.academicId}
            </p>
          </div>
          {dir === 'rtl' ? (
            <ChevronLeft className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          ) : (
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          )}
        </Link>
      </div>
    </aside>
  );

  return (
    <>
      <div className="hidden lg:flex h-full shrink-0">{sidebarContent}</div>

      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={onClose}
          />
          <div className="relative z-10 h-full">{sidebarContent}</div>
        </div>
      )}
    </>
  );
};

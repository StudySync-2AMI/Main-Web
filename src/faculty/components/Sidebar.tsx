import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  CalendarCheck2,
  Award,
  FolderGit2,
  MessageSquare,
  HelpCircle,
  UserCheck2,
  GraduationCap,
  ChevronRight,
  ChevronLeft,
  X,
  ClipboardList,
  CalendarClock,
  BarChart3
} from 'lucide-react';
import { mockFacultyProfile } from '../data/facultyData';
import { useTranslation } from '../context/LanguageContext';
import { useRole } from '../../shared/RoleContext';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen = false, onClose }) => {
  const { t, language, dir } = useTranslation();
  const { role } = useRole();
  const isTA = role === 'ta';

  const allNavItems = [
    { to: '/faculty', label: t('nav.dashboard'), icon: LayoutDashboard },
    { to: '/faculty/attendance', label: t('nav.attendance'), icon: CalendarCheck2 },
    { to: '/faculty/grading', label: t('nav.grading'), icon: Award, badge: '2', profOnly: true },
    { to: '/faculty/assignments', label: t('nav.assignments'), icon: ClipboardList },
    { to: '/faculty/materials', label: t('nav.materials'), icon: FolderGit2 },
    { to: '/faculty/chat', label: t('nav.chat'), icon: MessageSquare },
    { to: '/faculty/forum', label: language === 'ar' ? 'استفسارات الطلاب' : 'Official Inquiries', icon: HelpCircle },
    { to: '/faculty/office-hours', label: t('nav.officeHours'), icon: CalendarClock },
    { to: '/faculty/analytics', label: t('nav.analytics'), icon: BarChart3, profOnly: true },
    { to: '/faculty/advising', label: t('nav.advising'), icon: UserCheck2, badge: '2', profOnly: true },
    { to: '/faculty/profile', label: t('nav.profile'), icon: GraduationCap },
  ];

  const navItems = isTA ? allNavItems.filter((item) => !item.profOnly) : allNavItems;

  const taInfo = mockFacultyProfile.teachingAssistants[0];
  const displayName = isTA
    ? (language === 'ar' ? taInfo.nameAr : taInfo.name)
    : (language === 'ar' ? mockFacultyProfile.nameAr : mockFacultyProfile.name);
  const displayAvatar = isTA ? taInfo.avatar : mockFacultyProfile.avatar;
  const displaySub = isTA
    ? 'TA • CS301 & CS302'
    : (language === 'ar' ? mockFacultyProfile.departmentAr : 'CS Department');

  const sidebarContent = (
    <aside className="w-60 bg-white text-slate-700 flex flex-col h-full border-r rtl:border-r-0 rtl:border-l border-slate-200 shrink-0">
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

      <div className="flex-1 py-3 px-2.5 space-y-0.5 overflow-y-auto">
        <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-2.5 mb-1.5">
          {t('nav.teaching')}
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/faculty'}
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
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 shrink-0">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </div>

      <div className="p-2.5 border-t border-slate-200 bg-slate-50/60">
        <Link
          to="/faculty/profile"
          onClick={onClose}
          className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-white transition-colors border border-transparent hover:border-slate-200"
        >
          <img
            src={displayAvatar}
            alt={displayName}
            className="w-8 h-8 rounded-lg object-cover ring-1 ring-slate-200 shrink-0"
          />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-slate-900 truncate">{displayName}</p>
            <p className="text-[11px] text-slate-500 truncate">{displaySub}</p>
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
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs" onClick={onClose} />
          <div className="relative z-10 h-full">{sidebarContent}</div>
        </div>
      )}
    </>
  );
};


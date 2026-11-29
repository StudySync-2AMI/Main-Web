import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { 
  MessageSquare, 
  FolderGit2, 
  CalendarDays, 
  LayoutDashboard, 
  User as UserIcon,
  GraduationCap, 
  ChevronRight,
  ChevronLeft,
  Users,
  Compass,
  HelpCircle,
  Sparkles,
  Bot,
  CalendarCheck,
  X,
  ClipboardList,
  MapPin,
  Briefcase
} from 'lucide-react';
import { currentUser } from '../../data/mockData';
import { useTranslation } from '../../context/LanguageContext';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen = false, onClose }) => {
  const { t, language, dir } = useTranslation();

  const navItems = [
    { to: '/student/campus', label: t('nav.overview'), icon: LayoutDashboard },
    { to: '/student/campus/chat', label: t('nav.chats'), icon: MessageSquare, badge: '8' },
    { to: '/student/campus/copilot', label: t('nav.aiCopilot'), icon: Bot },
    { to: '/student/campus/assignments', label: t('nav.assignments'), icon: ClipboardList },
    { to: '/student/campus/office-hours', label: t('nav.officeHours'), icon: MapPin },
    { to: '/student/campus/career', label: t('nav.career'), icon: Briefcase },
    { to: '/student/campus/teammates', label: t('nav.teammates'), icon: Users },
    { to: '/student/campus/timetable', label: t('nav.timetable'), icon: CalendarCheck },
    { to: '/student/campus/materials', label: t('nav.materials'), icon: FolderGit2 },
    { to: '/student/campus/calendar', label: t('nav.calendar'), icon: CalendarDays },
    { to: '/student/campus/forum', label: t('nav.forum'), icon: HelpCircle },
    { to: '/student/campus/reviews', label: t('nav.courseReviews'), icon: Sparkles },
    { to: '/student/campus/lost-found', label: t('nav.lostAndFound'), icon: Compass },
    { to: '/student/campus/profile', label: t('nav.profile'), icon: UserIcon },
  ];

  const displayName = language === 'ar' && currentUser.nameAr ? currentUser.nameAr : currentUser.name;

  const sidebarContent = (
    <aside className="w-60 bg-white text-slate-700 flex flex-col h-full border-r rtl:border-r-0 rtl:border-l border-slate-200 shrink-0">
      {/* Mobile Header */}
      <div className="lg:hidden px-4 py-3 border-b border-slate-200 flex items-center justify-between">
        <span className="font-bold text-sm text-slate-900">{t('common.campusHub')}</span>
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
          {t('nav.workspace')}
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/student/campus'}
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
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-blue-100 text-blue-700 shrink-0">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}

        <div className="pt-4 mt-2 border-t border-slate-100">
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-2.5 mb-1.5">
            {t('nav.services')}
          </div>

          <a
            href="/student/sis"
            
            className="group flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium text-slate-700 bg-slate-50 hover:bg-blue-50 hover:text-blue-700 transition-colors border border-slate-200"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <GraduationCap className="w-4 h-4 text-blue-600 shrink-0" />
              <div className="min-w-0">
                <span className="block font-semibold truncate">{t('nav.sisRegistration')}</span>
                <span className="text-[10px] text-slate-500 block truncate">{t('nav.sisDesc')}</span>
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

      {/* Student Profile Footer */}
      <div className="p-2.5 border-t border-slate-200 bg-slate-50/60">
        <Link
          to="/student/campus/profile"
          onClick={onClose}
          className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-white transition-colors group border border-transparent hover:border-slate-200"
        >
          <div className="relative shrink-0">
            <img
              src={currentUser.avatar}
              alt={displayName}
              className="w-8 h-8 rounded-lg object-cover ring-1 ring-slate-200"
            />
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-slate-900 truncate">{displayName}</p>
            <p className="text-[11px] text-slate-500 truncate">
              {language === 'ar' ? 'علوم الحاسب • الفرقة الثالثة' : 'CS • Level 3'}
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

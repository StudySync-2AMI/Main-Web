import React from 'react';
import {
  LayoutDashboard,
  BookOpen,
  MessageSquare,
  HelpCircle,
  UserCheck2,
  GraduationCap,
  CalendarClock,
  Building2,
  FolderKanban,
} from 'lucide-react';
import { mockFacultyProfile } from '../data/facultyData';
import { useTranslation } from '../../shared/LanguageContext';
import { useRole } from '../../shared/RoleContext';
import { SharedSidebar, SidebarNavItem } from '../../shared/layout/Sidebar';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen = false, onClose }) => {
  const { t, language } = useTranslation('faculty');
  const { role } = useRole();
  const isTA = role === 'ta';

  const allNavItems: (SidebarNavItem & { profOnly?: boolean })[] = [
    { to: '/faculty', end: true, label: t('nav.dashboard'), icon: LayoutDashboard },
    {
      to: '/faculty/courses',
      label: t('ui.faculty_components_Sidebar.my_courses'),
      icon: BookOpen,
    },
    { to: '/faculty/chat', label: t('nav.chat'), icon: MessageSquare },
    {
      to: '/faculty/forum',
      label: t('ui.faculty_components_Sidebar.official_inquiries'),
      icon: HelpCircle,
    },
    { to: '/faculty/office-hours', label: t('nav.officeHours'), icon: CalendarClock },
    {
      to: '/faculty/rooms',
      label: t('ui.faculty_components_Sidebar.rooms_halls'),
      icon: Building2,
    },
    {
      to: '/faculty/gp',
      label: t('ui.faculty_components_Sidebar.gp_supervision'),
      icon: FolderKanban,
    },
    {
      to: '/faculty/advising',
      label: t('nav.advising'),
      icon: UserCheck2,
      badge: '2',
      badgeClassName: 'bg-amber-50 text-amber-700 border border-amber-200',
      profOnly: true,
    },
    { to: '/faculty/profile', label: t('nav.profile'), icon: GraduationCap },
  ];

  const navItems = isTA ? allNavItems.filter((item) => !item.profOnly) : allNavItems;

  const taInfo = mockFacultyProfile.teachingAssistants[0];
  const displayName = isTA
    ? language === 'ar'
      ? taInfo.nameAr
      : taInfo.name
    : language === 'ar'
      ? mockFacultyProfile.nameAr
      : mockFacultyProfile.name;
  const displayAvatar = isTA ? taInfo.avatar : mockFacultyProfile.avatar;
  const displaySub = isTA
    ? 'TA • CS301 & CS302'
    : language === 'ar'
      ? mockFacultyProfile.departmentAr
      : 'CS Department';

  return (
    <SharedSidebar
      isOpen={isOpen}
      onClose={onClose}
      mobileTitle={t('common.portalName')}
      sectionLabel={t('nav.teaching')}
      navItems={navItems}
      profileFooter={{
        to: '/faculty/profile',
        avatar: displayAvatar,
        name: displayName,
        subtitle: displaySub,
      }}
    />
  );
};

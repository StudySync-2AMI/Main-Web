import React from 'react';
import {
  CalendarDays,
  Compass,
  LayoutDashboard,
  Settings,
  Timer,
  User as UserIcon,
  Bot,
  BookOpen,
} from 'lucide-react';
import { currentUser } from '../../data/mockData';
import { useTranslation } from '../../../shared/LanguageContext';
import { SharedSidebar, SidebarNavItem } from '../../../shared/layout/Sidebar';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen = false, onClose }) => {
  const { t, language } = useTranslation('campus');
  const { t: tSis } = useTranslation('sis');
  const { t: tFaculty } = useTranslation('faculty');

  const navItems: SidebarNavItem[] = [
    { to: '/student/campus', end: true, label: t('nav.overview'), icon: LayoutDashboard },
    { to: '/student/campus/courses', label: tFaculty('ui.faculty_components_Sidebar.my_courses'), icon: BookOpen },
    { to: '/student/campus/copilot', label: t('nav.aiCopilot'), icon: Bot },
    { to: '/student/campus/timetable', label: t('ui.campus_components_layout_Sidebar.schedule_calendar'), icon: CalendarDays },
    { to: '/student/campus/tracks', label: t('ui.campus_components_layout_Sidebar.career_tracks'), icon: Compass },
    { to: '/student/campus/focus', label: t('ui.campus_components_layout_Sidebar.focus_timer'), icon: Timer },
    { to: '/student/campus/settings', label: t('ui.shared_pages_Settings.title'), icon: Settings },
    { to: '/student/campus/profile', label: t('nav.profile'), icon: UserIcon },
  ];

  const displayName = language === 'ar' && currentUser.nameAr ? currentUser.nameAr : currentUser.name;

  return (
    <SharedSidebar
      isOpen={isOpen}
      onClose={onClose}
      mobileTitle={t('common.campusHub')}
      sectionLabel={t('nav.workspace')}
      navItems={navItems}
      profileFooter={{
        to: '/student/campus/profile',
        avatar: currentUser.avatar,
        name: displayName,
        subtitle: t('ui.campus_components_layout_Sidebar.cs_level_3'),
      }}
    />
  );
};

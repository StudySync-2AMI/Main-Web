import React from 'react';
import {
  CalendarDays,
  LayoutDashboard,
  User as UserIcon,
  Bot,
  BookOpen,
  FileText,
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
    { to: '/student/campus/requests', label: tSis('nav.requests'), icon: FileText },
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

import React from 'react';
import {
  MessageSquare,
  FolderGit2,
  CalendarDays,
  LayoutDashboard,
  User as UserIcon,
  GraduationCap,
  Users,
  Compass,
  Sparkles,
  Bot,
  ClipboardList,
  MapPin,
  Briefcase,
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

  const navItems: SidebarNavItem[] = [
    { to: '/student/campus', end: true, label: t('nav.overview'), icon: LayoutDashboard },
    { to: '/student/campus/chat', label: t('nav.chats'), icon: MessageSquare, badge: '8' },
    { to: '/student/campus/copilot', label: t('nav.aiCopilot'), icon: Bot },
    { to: '/student/campus/assignments', label: t('nav.assignments'), icon: ClipboardList },
    { to: '/student/campus/office-hours', label: t('nav.officeHours'), icon: MapPin },
    { to: '/student/campus/rooms', label: t('ui.campus_pages_OfficeHoursPage.rooms_study_spaces'), icon: CalendarDays },
    { to: '/student/campus/career', label: t('nav.career'), icon: Briefcase },
    { to: '/student/campus/teammates', label: t('nav.teammates'), icon: Users },
    { to: '/student/campus/timetable', label: t('ui.campus_components_layout_Sidebar.schedule_calendar'), icon: CalendarDays },
    { to: '/student/campus/materials', label: t('nav.materials'), icon: FolderGit2 },
    { to: '/student/campus/reviews', label: t('nav.courseReviews'), icon: Sparkles },
    { to: '/student/campus/lost-found', label: t('nav.lostAndFound'), icon: Compass },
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
      secondaryLink={{
        sectionLabel: t('nav.services'),
        href: '/student/sis',
        title: t('nav.sisRegistration'),
        subtitle: t('nav.sisDesc'),
        icon: GraduationCap,
      }}
      profileFooter={{
        to: '/student/campus/profile',
        avatar: currentUser.avatar,
        name: displayName,
        subtitle: t('ui.campus_components_layout_Sidebar.cs_level_3'),
        showOnlineDot: true,
      }}
    />
  );
};

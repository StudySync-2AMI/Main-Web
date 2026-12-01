import React from 'react';
import {
  LayoutDashboard,
  Bot,
  UserCheck2,
  CalendarCheck2,
  Award,
  Compass,
  FileText,
  GraduationCap,
  CreditCard,
  Building2,
  BookPlus,
  HelpCircle,
} from 'lucide-react';
import { mockStudentProfile } from '../../data/sisData';
import { useTranslation } from '../../../shared/LanguageContext';
import { SharedSidebar, SidebarNavItem } from '../../../shared/layout/Sidebar';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen = false, onClose }) => {
  const { t, language } = useTranslation('sis');

  const navItems: SidebarNavItem[] = [
    { to: '/student/sis', end: true, label: t('nav.dashboard'), icon: LayoutDashboard },
    { to: '/student/sis/ai-advisor', label: t('nav.aiAdvisor'), icon: Bot },
    {
      to: '/student/sis/registration',
      label: t('nav.registration'),
      icon: BookPlus,
      badge: 'Open',
      badgeClassName: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    },
    { to: '/student/sis/attendance', label: t('nav.attendance'), icon: CalendarCheck2, alert: true },
    { to: '/student/sis/year-work', label: t('nav.yearWork'), icon: Award },
    { to: '/student/sis/exam-schedule', label: t('nav.examSchedule'), icon: FileText },
    { to: '/student/sis/payments', label: t('nav.payments'), icon: CreditCard },
    { to: '/student/sis/transcript', label: t('nav.transcripts'), icon: Award },
    { to: '/student/sis/departments', label: t('nav.departments'), icon: Building2 },
    { to: '/student/sis/graduation', label: t('nav.graduation'), icon: Compass },
    { to: '/student/sis/requests', label: t('nav.requests'), icon: FileText },
    { to: '/student/sis/inquiries', label: t('ui.sis_components_layout_Sidebar.official_q_a'), icon: HelpCircle },
    { to: '/student/sis/profile', label: t('nav.profile'), icon: UserCheck2 },
  ];

  const displayName = language === 'ar' ? mockStudentProfile.fullNameAr : mockStudentProfile.fullName;

  return (
    <SharedSidebar
      isOpen={isOpen}
      onClose={onClose}
      mobileTitle={t('common.portalName')}
      sectionLabel={t('nav.academicGate')}
      navItems={navItems}
      secondaryLink={{
        sectionLabel: t('nav.social'),
        href: '/student/campus',
        title: t('nav.campusHub'),
        subtitle: t('nav.campusDesc'),
        icon: GraduationCap,
      }}
      profileFooter={{
        to: '/student/sis/profile',
        avatar: mockStudentProfile.avatar,
        name: displayName,
        subtitle: `ID: ${mockStudentProfile.academicId}`,
        subtitleClassName: 'font-mono',
      }}
    />
  );
};

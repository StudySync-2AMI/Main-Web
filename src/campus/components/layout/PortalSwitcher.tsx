import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, ArrowUpRight } from 'lucide-react';
import { useTranslation } from '../../../shared/LanguageContext';
import { PortalHeader } from '../../../shared/layout/PortalHeader';
import { INITIAL_CAMPUS_NOTIFS } from '../../data/campusExtendedData';

interface PortalSwitcherProps {
  onToggleSidebar?: () => void;
}

export const PortalSwitcher: React.FC<PortalSwitcherProps> = ({ onToggleSidebar }) => {
  const { t } = useTranslation('campus');

  return (
    <PortalHeader
      appName={t('common.appName')}
      badgeLabel={t('common.campusHub')}
      onToggleSidebar={onToggleSidebar}
      rightPrefix={
        <span className="hidden md:inline-flex text-[11px] font-medium text-slate-500 px-2">
          {t('common.currentTerm')}
        </span>
      }
      rightSuffix={
        <Link
          to="/student/sis"
          className="inline-flex items-center gap-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
        >
          <GraduationCap className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden sm:inline">{t('common.switchToSis')}</span>
          <span className="sm:hidden">SIS</span>
          <ArrowUpRight className="w-3.5 h-3.5 opacity-70 rtl:rotate-270 shrink-0" />
        </Link>
      }
      notifications={{
        items: INITIAL_CAMPUS_NOTIFS,
        titleKey: 'ui.campus_components_common_NotificationBell.notifications',
        ariaLabelKey: 'ui.campus_components_common_NotificationBell.notifications',
        markAllReadKey: 'ui.campus_components_common_NotificationBell.mark_all_read',
      }}
      roleLinkTitle={t('ui.campus_components_layout_PortalSwitcher.switch_role')}
      roleLinkLabel={t('ui.campus_components_layout_PortalSwitcher.role')}
    />
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, ArrowUpRight } from 'lucide-react';
import { useTranslation } from '../../../shared/LanguageContext';
import { PortalHeader } from '../../../shared/layout/PortalHeader';
import { INITIAL_SIS_NOTIFS } from '../../data/academicExtendedData';

interface PortalSwitcherProps {
  onToggleSidebar?: () => void;
}

export const PortalSwitcher: React.FC<PortalSwitcherProps> = ({ onToggleSidebar }) => {
  const { t } = useTranslation('sis');

  return (
    <PortalHeader
      appName={t('common.appName')}
      badgeLabel={t('common.portalName')}
      badgeClassName="bg-blue-50 text-blue-700 border-blue-200"
      onToggleSidebar={onToggleSidebar}
      rightPrefix={
        <span className="hidden md:inline-flex text-[11px] font-medium text-slate-500 px-2">
          {t('common.currentTerm')}
        </span>
      }
      rightSuffix={
        <Link
          to="/student/campus"
          className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
        >
          <MessageSquare className="w-3.5 h-3.5 text-blue-600 shrink-0" />
          <span className="hidden sm:inline">{t('common.switchToCampus')}</span>
          <span className="sm:hidden">Campus Hub</span>
          <ArrowUpRight className="w-3.5 h-3.5 opacity-70 rtl:rotate-270 shrink-0" />
        </Link>
      }
      notifications={{
        items: INITIAL_SIS_NOTIFS,
        titleKey: 'ui.sis_components_common_NotificationBell.sis_notifications',
        ariaLabelKey: 'ui.sis_components_common_NotificationBell.notifications',
        markAllReadKey: 'ui.sis_components_common_NotificationBell.mark_all_read',
      }}
      roleLinkTitle={t('ui.sis_components_layout_PortalSwitcher.switch_role')}
      roleLinkLabel={t('ui.sis_components_layout_PortalSwitcher.role')}
    />
  );
};

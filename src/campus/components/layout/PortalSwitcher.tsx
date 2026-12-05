import React from 'react';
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
        <span className="hidden md:inline-flex text-[11px] font-medium text-[var(--ink-muted)] px-2">
          {t('common.currentTerm')}
        </span>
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

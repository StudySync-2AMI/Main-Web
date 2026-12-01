import React from 'react';
import { useTranslation } from '../../shared/LanguageContext';
import { PortalHeader } from '../../shared/layout/PortalHeader';
import { INITIAL_FACULTY_NOTIFS } from '../data/facultyData';
import { useRole } from '../../shared/RoleContext';

interface PortalSwitcherProps {
  onToggleSidebar?: () => void;
}

export const PortalSwitcher: React.FC<PortalSwitcherProps> = ({ onToggleSidebar }) => {
  const { t } = useTranslation('faculty');
  const { role, setRole } = useRole();

  return (
    <PortalHeader
      appName={t('common.appName')}
      badgeLabel={
        role === 'ta'
          ? t('ui.faculty_components_PortalSwitcher.teaching_assistant')
          : t('common.portalName')
      }
      badgeClassName={
        role === 'ta'
          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
          : 'bg-violet-50 text-violet-700 border-violet-200'
      }
      onToggleSidebar={onToggleSidebar}
      rightPrefix={
        <div className="hidden md:flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-[11px] font-semibold">
          <button
            type="button"
            onClick={() => setRole('professor')}
            className={`px-2 py-1 rounded-md cursor-pointer transition-colors ${
              role === 'professor' ? 'bg-white text-blue-700 shadow-2xs' : 'text-slate-600'
            }`}
          >
            {t('ui.faculty_components_PortalSwitcher.professor')}
          </button>
          <button
            type="button"
            onClick={() => setRole('ta')}
            className={`px-2 py-1 rounded-md cursor-pointer transition-colors ${
              role === 'ta' ? 'bg-white text-emerald-700 shadow-2xs' : 'text-slate-600'
            }`}
          >
            {t('ui.faculty_components_PortalSwitcher.ta')}
          </button>
        </div>
      }
      notifications={{
        items: INITIAL_FACULTY_NOTIFS,
        titleKey: 'ui.faculty_components_common_NotificationBell.faculty_notifications',
        ariaLabelKey: 'ui.faculty_components_common_NotificationBell.notifications',
        markAllReadKey: 'ui.faculty_components_common_NotificationBell.mark_all_read',
      }}
      roleLinkTitle={t('ui.faculty_components_PortalSwitcher.switch_role')}
      roleLinkLabel={t('ui.faculty_components_PortalSwitcher.switch_role')}
    />
  );
};

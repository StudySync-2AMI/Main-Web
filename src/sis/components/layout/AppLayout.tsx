import React from 'react';
import { SharedAppLayout } from '../../../shared/layout/AppLayout';
import { Sidebar } from './Sidebar';
import { PortalSwitcher } from './PortalSwitcher';

export const AppLayout: React.FC = () => (
  <SharedAppLayout
    renderHeader={(onToggleSidebar) => <PortalSwitcher onToggleSidebar={onToggleSidebar} />}
    renderSidebar={(isOpen, onClose) => <Sidebar isOpen={isOpen} onClose={onClose} />}
  />
);

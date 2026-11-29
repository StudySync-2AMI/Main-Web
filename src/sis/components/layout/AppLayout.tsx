import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { PortalSwitcher } from './PortalSwitcher';

export const AppLayout: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex flex-col h-screen w-full overflow-hidden bg-slate-50">
      <PortalSwitcher onToggleSidebar={() => setIsSidebarOpen((v) => !v)} />

      <div className="flex flex-1 min-h-0 overflow-hidden">
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
        <main className="flex-1 min-w-0 flex flex-col overflow-hidden bg-slate-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

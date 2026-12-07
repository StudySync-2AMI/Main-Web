import React, { createContext, useContext, useState } from 'react';
import { Outlet } from 'react-router-dom';

const DesktopSidebarContext = createContext<{
  collapsed: boolean;
  toggle: () => void;
}>({ collapsed: false, toggle: () => {} });

export const useDesktopSidebar = () => useContext(DesktopSidebarContext);

interface SharedAppLayoutProps {
  renderHeader: (onToggleSidebar: () => void) => React.ReactNode;
  renderSidebar: (isOpen: boolean, onClose: () => void) => React.ReactNode;
}

export const SharedAppLayout: React.FC<SharedAppLayoutProps> = ({
  renderHeader,
  renderSidebar,
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(false);

  return (
    <DesktopSidebarContext.Provider
      value={{
        collapsed: isDesktopCollapsed,
        toggle: () => setIsDesktopCollapsed((v) => !v),
      }}
    >
      <div className="flex flex-col h-screen w-full overflow-hidden bg-[var(--bg-paper)] text-[var(--ink-primary)] atelier-grain">
        {renderHeader(() => setIsSidebarOpen((v) => !v))}

        <div className="flex flex-1 min-h-0 overflow-hidden">
          {renderSidebar(isSidebarOpen, () => setIsSidebarOpen(false))}
          <main className="flex-1 min-w-0 flex flex-col overflow-hidden bg-transparent">
            <Outlet />
          </main>
        </div>
      </div>
    </DesktopSidebarContext.Provider>
  );
};


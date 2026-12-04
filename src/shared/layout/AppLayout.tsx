import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';

interface SharedAppLayoutProps {
  renderHeader: (onToggleSidebar: () => void) => React.ReactNode;
  renderSidebar: (isOpen: boolean, onClose: () => void) => React.ReactNode;
}

export const SharedAppLayout: React.FC<SharedAppLayoutProps> = ({
  renderHeader,
  renderSidebar,
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex flex-col h-screen w-full overflow-hidden bg-[var(--bg-paper)] text-[var(--ink-primary)] atelier-grain">
      {renderHeader(() => setIsSidebarOpen((v) => !v))}

      <div className="flex flex-1 min-h-0 overflow-hidden">
        {renderSidebar(isSidebarOpen, () => setIsSidebarOpen(false))}
        <main className="flex-1 min-w-0 flex flex-col overflow-hidden bg-transparent">
          <Outlet />
        </main>
      </div>
    </div>
  );
};


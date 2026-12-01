import React from 'react';
import { Plus, Search, Trash2, X } from 'lucide-react';
import { CopilotChatSession } from '../../data/campusExtendedData';

interface AiCoPilotSidebarProps {
  sessions: CopilotChatSession[];
  activeSessionId: string;
  searchHistory: string;
  onSearchChange: (val: string) => void;
  onSelectSession: (id: string) => void;
  onNewChat: () => void;
  onDeleteSession: (id: string, e: React.MouseEvent) => void;
  onCloseMobile: () => void;
  newChatLabel: string;
  searchPlaceholder: string;
}

export const AiCoPilotSidebar: React.FC<AiCoPilotSidebarProps> = ({
  sessions,
  activeSessionId,
  searchHistory,
  onSearchChange,
  onSelectSession,
  onNewChat,
  onDeleteSession,
  onCloseMobile,
  newChatLabel,
  searchPlaceholder,
}) => {
  return (
    <aside className="w-64 bg-white border-r rtl:border-r-0 rtl:border-l border-slate-200 flex flex-col shrink-0 z-20 absolute lg:static inset-y-0 left-0 shadow-lg lg:shadow-none">
      <div className="p-3.5 border-b border-slate-100 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onNewChat}
            className="flex-1 h-9 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{newChatLabel}</span>
          </button>
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden p-2 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchHistory}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full h-8 pl-8 pr-3 rtl:pr-8 rtl:pl-3 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:bg-white focus:border-blue-500"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {sessions.map((s) => {
          const active = s.id === activeSessionId;
          return (
            <div
              key={s.id}
              onClick={() => onSelectSession(s.id)}
              className={`group p-2.5 rounded-xl cursor-pointer flex items-center justify-between gap-2 transition-colors ${
                active ? 'bg-blue-50 text-blue-900' : 'hover:bg-slate-50 text-slate-700'
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 bg-white border border-slate-200 rounded text-blue-700">
                    {s.courseCode}
                  </span>
                  <span className="text-[10px] text-slate-400">{s.updatedAt}</span>
                </div>
                <p className="text-xs font-semibold truncate mt-1">{s.title}</p>
              </div>

              <button
                type="button"
                onClick={(e) => onDeleteSession(s.id, e)}
                aria-label="Delete session"
                className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-rose-600 rounded cursor-pointer shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </aside>
  );
};


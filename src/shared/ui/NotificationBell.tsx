import React, { useState, useRef, useEffect } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useSharedLanguage } from '../LanguageContext';

export interface NotificationItem {
  id: string;
  titleKey: string;
  time: string;
  unread: boolean;
  to: string;
}

interface NotificationBellProps {
  initialItems: NotificationItem[];
  titleKey: string;
  ariaLabelKey: string;
  markAllReadKey: string;
}

export const NotificationBell: React.FC<NotificationBellProps> = ({
  initialItems,
  titleKey,
  ariaLabelKey,
  markAllReadKey,
}) => {
  const navigate = useNavigate();
  const { t } = useSharedLanguage();

  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(initialItems);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const unreadCount = items.filter((i) => i.unread).length;

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={t(ariaLabelKey)}
        className="relative p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
      >
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-blue-600 ring-2 ring-white" />
        )}
      </button>

      {open && (
        <div className="absolute right-0 rtl:right-auto rtl:left-0 mt-2 w-80 max-w-[calc(100vw-1.5rem)] bg-[var(--surface-card)] border-2 border-[var(--border-paper)] rounded-xl shadow-[4px_4px_0px_var(--shadow-anchor)] z-50 overflow-hidden">
          <div className="px-3.5 py-2.5 border-b border-[var(--border-soft)] flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--ink-primary)]">
              {t(titleKey)} ({unreadCount})
            </span>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={() => setItems((prev) => prev.map((i) => ({ ...i, unread: false })))}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--accent-oxford)] hover:underline cursor-pointer"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                <span>{t(markAllReadKey)}</span>
              </button>
            )}
          </div>

          <div className="divide-y divide-[var(--border-soft)] max-h-72 overflow-y-auto">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setItems((prev) => prev.map((i) => (i.id === item.id ? { ...i, unread: false } : i)));
                  setOpen(false);
                  navigate(item.to);
                }}
                className={`w-full p-3 text-left rtl:text-right hover:bg-[var(--surface-subtle)] transition-colors cursor-pointer flex items-start gap-2.5 ${
                  item.unread ? 'bg-[var(--accent-yellow)]' : ''
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                    item.unread ? 'bg-[var(--accent-terracotta)]' : 'bg-transparent'
                  }`}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-slate-800 leading-snug">
                    {t(item.titleKey)}
                  </p>
                  <span className="text-[10px] text-slate-400 mt-0.5 block">{item.time}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};


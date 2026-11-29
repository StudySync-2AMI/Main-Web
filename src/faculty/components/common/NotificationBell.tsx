import React, { useState, useRef, useEffect } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../../context/LanguageContext';

interface NotificationItem {
  id: string;
  title: string;
  titleAr: string;
  time: string;
  unread: boolean;
  to: string;
}

const INITIAL_NOTIFS: NotificationItem[] = [
  {
    id: 'pn1',
    title: 'New CS301 Grade Appeal from Kareem Tarek (#FWR-88412091)',
    titleAr: 'تظلم جديد في CS301 من كريم طارق (#FWR-88412091)',
    time: '20m ago',
    unread: true,
    to: '/faculty/grading',
  },
  {
    id: 'pn2',
    title: 'Nour El-Din Adel crossed 25% absence threshold in CS301',
    titleAr: 'تخطى الطالب نور الدين عادل نسبة 25% غياب في CS301',
    time: '1h ago',
    unread: true,
    to: '/faculty/attendance',
  },
  {
    id: 'pn3',
    title: 'New Office Hour booking: Kareem Tarek (Sun 12:15 PM)',
    titleAr: 'حجز ساعات مكتبية جديد: كريم طارق (الأحد 12:15 م)',
    time: '3h ago',
    unread: false,
    to: '/faculty/office-hours',
  },
];

export const NotificationBell: React.FC = () => {
  const navigate = useNavigate();
  const { language } = useTranslation();
  const isAr = language === 'ar';

  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(INITIAL_NOTIFS);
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
        aria-label={isAr ? 'الإشعارات' : 'Notifications'}
        className="relative p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
      >
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-blue-600 ring-2 ring-white" />
        )}
      </button>

      {open && (
        <div className="absolute right-0 rtl:right-auto rtl:left-0 mt-2 w-80 bg-white border border-slate-200 rounded-xl shadow-lg z-50 overflow-hidden">
          <div className="px-3.5 py-2.5 border-b border-slate-100 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-900">
              {isAr ? 'تنبيهات التدريس' : 'Faculty Notifications'} ({unreadCount})
            </span>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={() => setItems((prev) => prev.map((i) => ({ ...i, unread: false })))}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:underline cursor-pointer"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                <span>{isAr ? 'قراءة الكل' : 'Mark all read'}</span>
              </button>
            )}
          </div>

          <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setItems((prev) => prev.map((i) => (i.id === item.id ? { ...i, unread: false } : i)));
                  setOpen(false);
                  navigate(item.to);
                }}
                className={`w-full p-3 text-left rtl:text-right hover:bg-slate-50 transition-colors cursor-pointer flex items-start gap-2.5 ${
                  item.unread ? 'bg-blue-50/40' : ''
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                    item.unread ? 'bg-blue-600' : 'bg-transparent'
                  }`}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-slate-800 leading-snug">
                    {isAr ? item.titleAr : item.title}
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


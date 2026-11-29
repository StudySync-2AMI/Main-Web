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
    id: 'n1',
    title: 'Dr. Ahmed published Lec 07 DP slides in CS301',
    titleAr: 'د. أحمد منصور رفع محاضرة 7 البرمجة الديناميكية في CS301',
    time: '15m ago',
    unread: true,
    to: '/student/campus/materials',
  },
  {
    id: 'n2',
    title: 'Office Hour confirmed: Sun 12:15 PM (Room 304)',
    titleAr: 'تم تأكيد موعد الساعات المكتبية: الأحد 12:15 م (غرفة 304)',
    time: '1h ago',
    unread: true,
    to: '/student/campus/office-hours',
  },
  {
    id: 'n3',
    title: 'CS301 Assignment #3 due Friday 11:59 PM',
    titleAr: 'موعد تسليم تكليف CS301 #3 يوم الجمعة 11:59 م',
    time: '3h ago',
    unread: false,
    to: '/student/campus/assignments',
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

  const markAllRead = () => {
    setItems((prev) => prev.map((i) => ({ ...i, unread: false })));
  };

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
              {isAr ? 'الإشعارات' : 'Notifications'} ({unreadCount})
            </span>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllRead}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:underline cursor-pointer"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                <span>{isAr ? 'تحديد الكل كمقروء' : 'Mark all read'}</span>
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


import { TimetableBlock } from '../../types/campusLife';
import { EventCategory } from '../../types/calendar';

export type DayKey = 'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday';
export type ScopeFilter = 'all' | 'official' | 'deadlines_exams' | 'personal';

export const DAYS: DayKey[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'];
export const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export const START_HOUR = 8;
export const END_HOUR = 18;
export const HOUR_HEIGHT = 60;

export const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + (m || 0);
};

export const formatHourLabel = (h: number) => {
  if (h === 12) return '12 PM';
  return h > 12 ? `${h - 12} PM` : `${h} AM`;
};

export const pad2 = (n: number) => String(n).padStart(2, '0');
export const toDateKey = (y: number, m: number, d: number) => `${y}-${pad2(m + 1)}-${pad2(d)}`;
export const extractDateKey = (iso: string) => iso.slice(0, 10);
export const formatTime = (iso: string) => {
  const timePart = iso.split('T')[1];
  if (!timePart) return 'All day';
  const [hh, mm] = timePart.split(':').map(Number);
  const ampm = hh >= 12 ? 'PM' : 'AM';
  const h12 = hh % 12 || 12;
  return `${h12}:${pad2(mm || 0)} ${ampm}`;
};

export const CATEGORY_META: Record<
  EventCategory,
  { label: string; pill: string; dot: string; border: string }
> = {
  lecture: {
    label: 'Lecture',
    pill: 'bg-blue-50 text-blue-700 border-blue-200',
    dot: 'bg-blue-600',
    border: 'border-l-blue-600',
  },
  section: {
    label: 'Lab / Section',
    pill: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dot: 'bg-emerald-600',
    border: 'border-l-emerald-600',
  },
  deadline: {
    label: 'Deadline',
    pill: 'bg-rose-50 text-rose-700 border-rose-200',
    dot: 'bg-rose-600',
    border: 'border-l-rose-600',
  },
  exam: {
    label: 'Exam',
    pill: 'bg-violet-50 text-violet-700 border-violet-200',
    dot: 'bg-violet-600',
    border: 'border-l-violet-600',
  },
  holiday: {
    label: 'Holiday',
    pill: 'bg-amber-50 text-amber-800 border-amber-200',
    dot: 'bg-amber-500',
    border: 'border-l-amber-500',
  },
  personal: {
    label: 'Personal',
    pill: 'bg-slate-100 text-slate-700 border-slate-200',
    dot: 'bg-slate-500',
    border: 'border-l-slate-500',
  },
};

export const getBlockTheme = (type: TimetableBlock['type']) => {
  if (type === 'lab') {
    return {
      card: 'bg-emerald-50/90 hover:bg-emerald-100/80 border-emerald-200 border-l-emerald-600 text-slate-900',
      badge: 'bg-emerald-100 text-emerald-800',
      dot: 'bg-emerald-600',
    };
  }
  if (type === 'section') {
    return {
      card: 'bg-violet-50/90 hover:bg-violet-100/80 border-violet-200 border-l-violet-600 text-slate-900',
      badge: 'bg-violet-100 text-violet-800',
      dot: 'bg-violet-600',
    };
  }
  return {
    card: 'bg-blue-50/90 hover:bg-blue-100/80 border-blue-200 border-l-blue-600 text-slate-900',
    badge: 'bg-blue-100 text-blue-800',
    dot: 'bg-blue-600',
  };
};


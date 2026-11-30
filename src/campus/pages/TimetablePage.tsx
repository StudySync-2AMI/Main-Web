import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockWeeklyTimetable } from '../data/campusExtendedData';
import { sampleCalendarEvents } from '../data/mockData';
import { TimetableBlock } from '../types/campusLife';
import { CalendarEvent, EventCategory } from '../types/calendar';
import { useTranslation } from '../context/LanguageContext';
import {
  Clock,
  MapPin,
  User,
  Download,
  Printer,
  MessageSquare,
  BookOpen,
  CalendarClock,
  LayoutGrid,
  Calendar as CalendarIcon,
  List,
  Plus,
  ChevronLeft,
  ChevronRight,
  X,
  AlertCircle,
} from 'lucide-react';

type DayKey = 'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday';
type ScopeFilter = 'all' | 'official' | 'deadlines_exams' | 'personal';

const DAYS: DayKey[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'];
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES = [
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

const DAY_SHORT: Record<DayKey, { en: string; ar: string }> = {
  Sunday: { en: 'Sun', ar: 'أحد' },
  Monday: { en: 'Mon', ar: 'إثنين' },
  Tuesday: { en: 'Tue', ar: 'ثلاثاء' },
  Wednesday: { en: 'Wed', ar: 'أربعاء' },
  Thursday: { en: 'Thu', ar: 'خميس' },
};

const DAY_FULL_AR: Record<DayKey, string> = {
  Sunday: 'الأحد',
  Monday: 'الإثنين',
  Tuesday: 'الثلاثاء',
  Wednesday: 'الأربعاء',
  Thursday: 'الخميس',
};

const START_HOUR = 8;
const END_HOUR = 18;
const HOUR_HEIGHT = 60;

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + (m || 0);
};

const formatHourLabel = (h: number) => {
  if (h === 12) return '12 PM';
  return h > 12 ? `${h - 12} PM` : `${h} AM`;
};

const pad2 = (n: number) => String(n).padStart(2, '0');
const toDateKey = (y: number, m: number, d: number) => `${y}-${pad2(m + 1)}-${pad2(d)}`;
const extractDateKey = (iso: string) => iso.slice(0, 10);
const formatTime = (iso: string) => {
  const timePart = iso.split('T')[1];
  if (!timePart) return 'All day';
  const [hh, mm] = timePart.split(':').map(Number);
  const ampm = hh >= 12 ? 'PM' : 'AM';
  const h12 = hh % 12 || 12;
  return `${h12}:${pad2(mm || 0)} ${ampm}`;
};

const CATEGORY_META: Record<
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

const getBlockTheme = (type: TimetableBlock['type']) => {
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

export const TimetablePage: React.FC = () => {
  const navigate = useNavigate();
  const { language } = useTranslation();
  const isAr = language === 'ar';

  const [viewMode, setViewMode] = useState<'week' | 'month' | 'agenda'>('week');
  const [scopeFilter, setScopeFilter] = useState<ScopeFilter>('all');
  const [officialTypeFilter, setOfficialTypeFilter] = useState<'ALL' | 'lecture' | 'lab' | 'section'>('ALL');
  const [mobileDay, setMobileDay] = useState<DayKey>('Sunday');

  // Month & Week Calendar state (Nov 29 – Dec 3, 2026 is current Sun–Thu week)
  const [weekStartStr, setWeekStartStr] = useState('2026-11-29');
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(10); // Nov 2026
  const [selectedDateKey, setSelectedDateKey] = useState('2026-11-30');
  const [events, setEvents] = useState<CalendarEvent[]>(() => [
    {
      id: 'ev-cur-1',
      title: 'HUM201: Case Brief #2 Due',
      description: 'Submit written response or PDF before 11:59 PM',
      category: 'deadline',
      startDate: '2026-11-30T23:59:00',
      courseCode: 'HUM201',
      priority: 'high',
    },
    {
      id: 'ev-cur-2',
      title: 'CS301 Quiz #2 (Dynamic Programming)',
      description: 'In-hall 30 min quiz during lecture slot',
      category: 'exam',
      startDate: '2026-12-01T12:00:00',
      endDate: '2026-12-01T13:00:00',
      location: 'Auditorium 2',
      courseCode: 'CS301',
      priority: 'high',
    },
    {
      id: 'ev-cur-3',
      title: 'GP400 Methodology Review Group Study',
      description: 'Prepare slides with Team #4',
      category: 'personal',
      startDate: '2026-12-02T14:00:00',
      endDate: '2026-12-02T16:00:00',
      location: 'Central Library • Pod S-12',
      courseCode: 'GP400',
      priority: 'medium',
    },
    {
      id: 'ev-cur-4',
      title: 'CS302 Lab #3 Submission Deadline',
      category: 'deadline',
      startDate: '2026-12-03T23:59:00',
      courseCode: 'CS302',
      priority: 'high',
    },
    ...sampleCalendarEvents,
  ]);

  // Modals
  const [selectedBlock, setSelectedBlock] = useState<TimetableBlock | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<EventCategory>('personal');
  const [newDate, setNewDate] = useState('2026-11-30T14:00');
  const [newLocation, setNewLocation] = useState('Central Library • Pod S-12');
  const [newCourseCode, setNewCourseCode] = useState('');

  // Official weekly timetable filtered
  const filteredOfficialSlots = useMemo(() => {
    if (scopeFilter === 'deadlines_exams' || scopeFilter === 'personal') return [];
    return mockWeeklyTimetable.filter(
      (s) => officialTypeFilter === 'ALL' || s.type === officialTypeFilter
    );
  }, [scopeFilter, officialTypeFilter]);

  // Calendar events filtered by scope
  const filteredCalendarEvents = useMemo(() => {
    return events.filter((ev) => {
      if (scopeFilter === 'official') return ev.category === 'lecture' || ev.category === 'section';
      if (scopeFilter === 'deadlines_exams')
        return ev.category === 'deadline' || ev.category === 'exam' || ev.category === 'holiday';
      if (scopeFilter === 'personal') return ev.category === 'personal';
      return true;
    });
  }, [events, scopeFilter]);

  // Expand recurring official weekly classes onto matching weekdays in the Month grid!
  const monthEventsByDate = useMemo(() => {
    const map: Record<string, CalendarEvent[]> = {};
    filteredCalendarEvents.forEach((ev) => {
      const key = extractDateKey(ev.startDate);
      if (!map[key]) map[key] = [];
      map[key].push(ev);
    });

    if (scopeFilter === 'all' || scopeFilter === 'official') {
      const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
      const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      for (let d = 1; d <= daysInMonth; d++) {
        const wdName = dayNames[new Date(viewYear, viewMonth, d).getDay()];
        const key = toDateKey(viewYear, viewMonth, d);
        filteredOfficialSlots
          .filter((s) => s.day === wdName)
          .forEach((slot) => {
            if (!map[key]) map[key] = [];
            map[key].push({
              id: `rec-${slot.id}-${key}`,
              title: `${slot.courseCode}: ${slot.courseName}`,
              description: `${slot.instructor} • ${slot.type.toUpperCase()}`,
              category: slot.type === 'lecture' ? 'lecture' : 'section',
              startDate: `${key}T${slot.startTime}:00`,
              endDate: `${key}T${slot.endTime}:00`,
              location: slot.hall,
              courseCode: slot.courseCode,
              priority: 'medium',
            });
          });
      }
    }
    return map;
  }, [filteredCalendarEvents, filteredOfficialSlots, scopeFilter, viewYear, viewMonth]);

  const calendarCells = useMemo(() => {
    const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: { day: number | null; dateKey: string | null }[] = [];
    for (let i = 0; i < firstDayOfMonth; i++) cells.push({ day: null, dateKey: null });
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({ day: d, dateKey: toDateKey(viewYear, viewMonth, d) });
    }
    while (cells.length % 7 !== 0) cells.push({ day: null, dateKey: null });
    return cells;
  }, [viewYear, viewMonth]);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setEvents((prev) => [
      {
        id: 'ev-' + Date.now(),
        title: newTitle.trim(),
        category: newCategory,
        startDate: newDate,
        location: newLocation.trim() || undefined,
        courseCode: newCourseCode.trim().toUpperCase() || undefined,
        priority: newCategory === 'deadline' || newCategory === 'exam' ? 'high' : 'medium',
      },
      ...prev,
    ]);
    setSelectedDateKey(extractDateKey(newDate));
    setNewTitle('');
    setNewCourseCode('');
    setShowAddModal(false);
  };

  const handleExportIcs = () => {
    const dayToByDay: Record<string, string> = {
      Sunday: 'SU',
      Monday: 'MO',
      Tuesday: 'TU',
      Wednesday: 'WE',
      Thursday: 'TH',
    };
    const dayToSampleDate: Record<string, string> = {
      Sunday: '20261206',
      Monday: '20261207',
      Tuesday: '20261208',
      Wednesday: '20261209',
      Thursday: '20261210',
    };

    let ics = `BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//StudySync//Schedule & Calendar//EN\n`;
    mockWeeklyTimetable.forEach((b) => {
      const dateStr = dayToSampleDate[b.day] || '20261206';
      const start = b.startTime.replace(':', '') + '00';
      const end = b.endTime.replace(':', '') + '00';
      ics += `BEGIN:VEVENT\nUID:${b.id}@studysync.edu\nSUMMARY:${b.courseCode} - ${b.courseName} (${b.type})\nDTSTART:${dateStr}T${start}\nDTEND:${dateStr}T${end}\nRRULE:FREQ=WEEKLY;BYDAY=${dayToByDay[b.day] || 'SU'}\nLOCATION:${b.hall}\nDESCRIPTION:Instructor: ${b.instructor}\nEND:VEVENT\n`;
    });
    ics += `END:VCALENDAR`;

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'StudySync_Schedule_Fall2026.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const weekDates = useMemo(() => {
    const [y, m, d] = weekStartStr.split('-').map(Number);
    return DAYS.map((day, idx) => {
      const dt = new Date(y, m - 1, d + idx);
      const key = toDateKey(dt.getFullYear(), dt.getMonth(), dt.getDate());
      return { day, dateKey: key, dayNum: dt.getDate(), monthShort: MONTH_NAMES[dt.getMonth()].slice(0, 3) };
    });
  }, [weekStartStr]);

  const shiftWeek = (deltaDays: number) => {
    const [y, m, d] = weekStartStr.split('-').map(Number);
    const dt = new Date(y, m - 1, d + deltaDays);
    setWeekStartStr(toDateKey(dt.getFullYear(), dt.getMonth(), dt.getDate()));
  };

  const hours = Array.from({ length: END_HOUR - START_HOUR + 1 }, (_, i) => START_HOUR + i);
  const gridHeight = (END_HOUR - START_HOUR) * HOUR_HEIGHT;
  const selectedDayEvents = monthEventsByDate[selectedDateKey] || [];
  const sortedAgenda = useMemo(
    () => [...filteredCalendarEvents].sort((a, b) => a.startDate.localeCompare(b.startDate)),
    [filteredCalendarEvents]
  );

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-[#f8fafc]">
      <div className="max-w-6xl mx-auto space-y-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {isAr ? 'الجدول الدراسي والتقويم' : 'Schedule & Academic Calendar'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {isAr
                ? 'عرض موحد للمحاضرات والمعامل الأسبوعية الثابتة مع المواعيد النهائية والامتحانات.'
                : 'Unified view of your constant official classes alongside deadlines, exams, and study blocks.'}
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Week / Month / Agenda Switcher */}
            <div className="inline-flex p-1 bg-slate-200/75 rounded-xl text-xs font-semibold border border-slate-200">
              <button
                type="button"
                onClick={() => setViewMode('week')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg cursor-pointer ${
                  viewMode === 'week' ? 'bg-white text-slate-900 shadow-2xs font-bold' : 'text-slate-600'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>{isAr ? 'أسبوعي' : 'Week'}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('month')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg cursor-pointer ${
                  viewMode === 'month' ? 'bg-white text-slate-900 shadow-2xs font-bold' : 'text-slate-600'
                }`}
              >
                <CalendarIcon className="w-3.5 h-3.5" />
                <span>{isAr ? 'شهري' : 'Month'}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('agenda')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg cursor-pointer ${
                  viewMode === 'agenda' ? 'bg-white text-slate-900 shadow-2xs font-bold' : 'text-slate-600'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>{isAr ? 'الأجندة' : 'Agenda'}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setNewDate(`${selectedDateKey}T14:00`);
                setShowAddModal(true);
              }}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-2xs cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{isAr ? 'إضافة حدث' : 'Add Event'}</span>
            </button>

            <button
              type="button"
              onClick={handleExportIcs}
              aria-label="Export .ics"
              title="Export .ics"
              className="h-9 px-3 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">.ics</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              aria-label="Print schedule"
              className="h-9 w-9 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl flex items-center justify-center cursor-pointer"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scope & Official Class Filters */}
        <div className="bg-white border border-slate-200 rounded-2xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
          <div className="flex items-center gap-1.5 flex-wrap text-xs">
            {(
              [
                { id: 'all', label: isAr ? 'الكل (الجدول + الأحداث)' : 'All' },
                { id: 'official', label: isAr ? 'الجدول الرسمي الثابت (محاضرات ومعامل)' : 'Official Classes Only' },
                { id: 'deadlines_exams', label: isAr ? 'التسليمات والامتحانات' : 'Deadlines & Exams' },
                { id: 'personal', label: isAr ? 'مذاكرة شخصية' : 'Personal Study' },
              ] as const
            ).map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setScopeFilter(pill.id)}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                  scopeFilter === pill.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>

          {(scopeFilter === 'all' || scopeFilter === 'official') && viewMode === 'week' && (
            <div className="flex items-center gap-1 text-[11px] font-semibold">
              {(['ALL', 'lecture', 'lab', 'section'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setOfficialTypeFilter(t)}
                  className={`px-2.5 py-1 rounded-md border cursor-pointer ${
                    officialTypeFilter === t
                      ? 'bg-blue-50 text-blue-700 border-blue-200'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {t === 'ALL' ? (isAr ? 'الكل' : 'All Types') : t.toUpperCase()}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* WEEK VIEW (Time-Proportional Weekly Schedule + Deadlines & Exams) */}
        {viewMode === 'week' && (
          <div className="space-y-3">
            {/* Week Navigation Bar */}
            <div className="bg-white border border-slate-200 rounded-2xl px-4 py-2.5 flex items-center justify-between shadow-2xs">
              <span className="text-xs sm:text-sm font-extrabold text-slate-900">
                {weekDates[0].monthShort} {weekDates[0].dayNum} – {weekDates[4].monthShort}{' '}
                {weekDates[4].dayNum}, 2026
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setWeekStartStr('2026-11-29')}
                  className="h-8 px-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                >
                  {isAr ? 'هذا الأسبوع' : 'This Week'}
                </button>
                <button
                  type="button"
                  onClick={() => shiftWeek(-7)}
                  aria-label="Previous week"
                  className="h-8 w-8 rounded-lg border border-slate-200 hover:bg-slate-50 flex items-center justify-center text-slate-600 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => shiftWeek(7)}
                  aria-label="Next week"
                  className="h-8 w-8 rounded-lg border border-slate-200 hover:bg-slate-50 flex items-center justify-center text-slate-600 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="hidden lg:block bg-white border border-slate-200 rounded-2xl shadow-2xs overflow-hidden">
              {/* Day Headers with Dates */}
              <div className="grid grid-cols-[68px_repeat(5,minmax(0,1fr))] border-b border-slate-200 bg-slate-50/70">
                <div className="p-3 text-[11px] font-bold text-slate-400 text-center">
                  {isAr ? 'الوقت' : 'Time'}
                </div>
                {weekDates.map(({ day, dateKey, dayNum, monthShort }) => {
                  const isToday = dateKey === '2026-11-30';
                  return (
                    <div
                      key={day}
                      className={`p-3 border-l border-slate-200/80 flex items-center justify-between ${
                        isToday ? 'bg-blue-50/50' : ''
                      }`}
                    >
                      <span className="text-xs font-extrabold text-slate-900">
                        {isAr ? DAY_FULL_AR[day] : day}
                      </span>
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                          isToday ? 'bg-blue-600 text-white' : 'text-slate-500'
                        }`}
                      >
                        {monthShort} {dayNum}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Deadlines / All-Day Strip */}
              <div className="grid grid-cols-[68px_repeat(5,minmax(0,1fr))] border-b border-slate-200 bg-slate-50/30">
                <div className="p-2 text-[10px] font-bold uppercase text-slate-400 flex items-center justify-center">
                  {isAr ? 'مواعيد' : 'Due'}
                </div>
                {weekDates.map(({ day, dateKey }) => {
                  const dueItems = filteredCalendarEvents.filter(
                    (ev) =>
                      extractDateKey(ev.startDate) === dateKey &&
                      (ev.category === 'deadline' || ev.category === 'holiday')
                  );
                  return (
                    <div
                      key={day}
                      className="p-1.5 border-l border-slate-200/80 space-y-1 min-h-[34px]"
                    >
                      {dueItems.map((ev) => {
                        const meta = CATEGORY_META[ev.category];
                        return (
                          <div
                            key={ev.id}
                            title={`${ev.title} (${formatTime(ev.startDate)})`}
                            className={`text-[10px] font-bold px-2 py-1 rounded-lg border truncate ${meta.pill}`}
                          >
                            {ev.title}
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>

              {/* Hourly Time Grid */}
              <div
                className="grid grid-cols-[68px_repeat(5,minmax(0,1fr))] relative"
                style={{ height: `${gridHeight}px` }}
              >
                <div className="relative bg-slate-50/40">
                  {hours.slice(0, -1).map((h, i) => (
                    <div
                      key={h}
                      className="absolute w-full pr-2 text-right text-[11px] font-mono font-medium text-slate-400 -translate-y-2"
                      style={{ top: `${i * HOUR_HEIGHT}px` }}
                    >
                      {i > 0 ? formatHourLabel(h) : ''}
                    </div>
                  ))}
                </div>

                {weekDates.map(({ day, dateKey }) => {
                  const daySlots = filteredOfficialSlots.filter((s) => s.day === day);
                  const timedEvents = filteredCalendarEvents.filter(
                    (ev) =>
                      extractDateKey(ev.startDate) === dateKey &&
                      ev.category !== 'deadline' &&
                      ev.category !== 'holiday'
                  );

                  return (
                    <div key={day} className="relative border-l border-slate-200/80">
                      {hours.slice(0, -1).map((h, i) => (
                        <div
                          key={h}
                          className="absolute inset-x-0 border-t border-slate-100 pointer-events-none"
                          style={{ top: `${i * HOUR_HEIGHT}px` }}
                        />
                      ))}

                      {/* Official Classes */}
                      {daySlots.map((slot) => {
                        const startMin = toMinutes(slot.startTime) - START_HOUR * 60;
                        const durMin = Math.max(
                          45,
                          toMinutes(slot.endTime) - toMinutes(slot.startTime)
                        );
                        const topPx = (startMin / 60) * HOUR_HEIGHT + 2;
                        const heightPx = (durMin / 60) * HOUR_HEIGHT - 4;
                        const theme = getBlockTheme(slot.type);

                        return (
                          <button
                            key={slot.id}
                            type="button"
                            onClick={() => setSelectedBlock(slot)}
                            style={{ top: `${topPx}px`, height: `${heightPx}px` }}
                            className={`absolute inset-x-1.5 rounded-xl border border-l-4 p-2.5 text-left rtl:text-right flex flex-col justify-between overflow-hidden transition-all cursor-pointer shadow-2xs ${theme.card}`}
                          >
                            <div className="min-w-0">
                              <div className="flex items-center justify-between gap-1">
                                <span className="text-[11px] font-mono font-extrabold text-slate-900">
                                  {slot.courseCode}
                                </span>
                                <span
                                  className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ${theme.badge}`}
                                >
                                  {slot.type}
                                </span>
                              </div>
                              <p className="text-xs font-bold text-slate-800 truncate mt-0.5">
                                {slot.courseName}
                              </p>
                            </div>

                            <div className="text-[10px] text-slate-600 space-y-0.5">
                              <p className="font-mono">
                                {slot.startTime} – {slot.endTime}
                              </p>
                              <p className="truncate">{slot.hall}</p>
                            </div>
                          </button>
                        );
                      })}

                      {/* Timed Exams & Personal Study Events */}
                      {timedEvents.map((ev) => {
                        const timePart = ev.startDate.split('T')[1]?.slice(0, 5) || '12:00';
                        const endPart = ev.endDate?.split('T')[1]?.slice(0, 5);
                        const startMin = Math.max(0, toMinutes(timePart) - START_HOUR * 60);
                        const durMin = endPart
                          ? Math.max(45, toMinutes(endPart) - toMinutes(timePart))
                          : 60;
                        const topPx = (startMin / 60) * HOUR_HEIGHT + 2;
                        const heightPx = (durMin / 60) * HOUR_HEIGHT - 4;
                        const meta = CATEGORY_META[ev.category];

                        return (
                          <div
                            key={ev.id}
                            style={{ top: `${topPx}px`, height: `${heightPx}px` }}
                            className={`absolute inset-x-1.5 rounded-xl border border-l-4 p-2 text-left rtl:text-right flex flex-col justify-between overflow-hidden shadow-2xs ${meta.pill} ${meta.border}`}
                          >
                            <div className="min-w-0">
                              <div className="flex items-center justify-between gap-1">
                                <span className="text-[10px] font-bold uppercase">{meta.label}</span>
                                {ev.courseCode && (
                                  <span className="text-[10px] font-mono font-bold">
                                    {ev.courseCode}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs font-bold text-slate-900 truncate mt-0.5">
                                {ev.title}
                              </p>
                            </div>
                            <div className="text-[10px] opacity-80 truncate">
                              {formatTime(ev.startDate)}
                              {ev.location ? ` • ${ev.location}` : ''}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Mobile Day-Tabs for Week View */}
            <div className="lg:hidden space-y-3">
              <div className="grid grid-cols-5 gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200">
                {weekDates.map(({ day, dateKey, dayNum }) => {
                  const active = mobileDay === day;
                  const count =
                    filteredOfficialSlots.filter((s) => s.day === day).length +
                    filteredCalendarEvents.filter((ev) => extractDateKey(ev.startDate) === dateKey)
                      .length;
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => setMobileDay(day)}
                      className={`py-2 rounded-xl text-xs font-bold flex flex-col items-center cursor-pointer transition-colors ${
                        active ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <span>{isAr ? DAY_SHORT[day].ar : DAY_SHORT[day].en}</span>
                      <span className={`text-[10px] ${active ? 'text-blue-100' : 'text-slate-400'}`}>
                        {dayNum} ({count})
                      </span>
                    </button>
                  );
                })}
              </div>

              {(() => {
                const activeDateObj = weekDates.find((w) => w.day === mobileDay) || weekDates[0];
                const dayEvents = filteredCalendarEvents.filter(
                  (ev) => extractDateKey(ev.startDate) === activeDateObj.dateKey
                );
                const dayClasses = filteredOfficialSlots
                  .filter((s) => s.day === mobileDay)
                  .sort((a, b) => toMinutes(a.startTime) - toMinutes(b.startTime));

                if (dayEvents.length === 0 && dayClasses.length === 0) {
                  return (
                    <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-xs text-slate-500">
                      {isAr ? 'لا توجد حصص أو مواعيد في هذا اليوم' : 'No classes or events on this day'}
                    </div>
                  );
                }

                return (
                  <div className="space-y-2.5">
                    {dayEvents.map((ev) => {
                      const meta = CATEGORY_META[ev.category];
                      return (
                        <div
                          key={ev.id}
                          className={`rounded-2xl border border-l-4 p-4 space-y-1 text-xs ${meta.pill} ${meta.border}`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold uppercase text-[10px]">{meta.label}</span>
                            <span className="font-mono text-[11px]">{formatTime(ev.startDate)}</span>
                          </div>
                          <p className="text-sm font-bold text-slate-900">{ev.title}</p>
                          {ev.location && <p className="text-xs opacity-80">{ev.location}</p>}
                        </div>
                      );
                    })}

                    {dayClasses.map((slot) => {
                      const theme = getBlockTheme(slot.type);
                      return (
                        <button
                          key={slot.id}
                          type="button"
                          onClick={() => setSelectedBlock(slot)}
                          className={`w-full rounded-2xl border border-l-4 p-4 text-left rtl:text-right space-y-1.5 cursor-pointer ${theme.card}`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-mono font-extrabold">
                              {slot.courseCode} • {slot.startTime} – {slot.endTime}
                            </span>
                            <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${theme.badge}`}>
                              {slot.type}
                            </span>
                          </div>
                          <p className="text-sm font-bold text-slate-900">{slot.courseName}</p>
                          <p className="text-xs text-slate-600">
                            {slot.hall} • {slot.instructor}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                );
              })()}
            </div>
          </div>
        )}

        {/* MONTH VIEW (Combines recurring official classes + deadlines/exams/personal) */}
        {viewMode === 'month' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl shadow-2xs overflow-hidden">
              <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-base font-extrabold text-slate-900">
                  {MONTH_NAMES[viewMonth]} {viewYear}
                </h2>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setViewYear(2026);
                      setViewMonth(10);
                      setSelectedDateKey('2026-11-30');
                    }}
                    className="h-8 px-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                  >
                    Today
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      viewMonth === 0
                        ? (setViewYear((y) => y - 1), setViewMonth(11))
                        : setViewMonth((m) => m - 1)
                    }
                    className="h-8 w-8 rounded-lg border border-slate-200 hover:bg-slate-50 flex items-center justify-center text-slate-600 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      viewMonth === 11
                        ? (setViewYear((y) => y + 1), setViewMonth(0))
                        : setViewMonth((m) => m + 1)
                    }
                    className="h-8 w-8 rounded-lg border border-slate-200 hover:bg-slate-50 flex items-center justify-center text-slate-600 cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50/70">
                {WEEKDAYS.map((wd) => (
                  <div
                    key={wd}
                    className="py-2 text-center text-[11px] font-bold uppercase tracking-wider text-slate-400"
                  >
                    {wd}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 divide-x divide-y divide-slate-100">
                {calendarCells.map((cell, idx) => {
                  if (!cell.day || !cell.dateKey) {
                    return <div key={idx} className="min-h-[72px] sm:min-h-[92px] bg-slate-50/40" />;
                  }
                  const dayEvents = monthEventsByDate[cell.dateKey] || [];
                  const isSelected = cell.dateKey === selectedDateKey;
                  const isToday = cell.dateKey === '2026-11-30';

                  return (
                    <button
                      key={cell.dateKey}
                      type="button"
                      onClick={() => setSelectedDateKey(cell.dateKey!)}
                      className={`min-h-[72px] sm:min-h-[92px] p-1.5 sm:p-2 text-left flex flex-col justify-between transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-blue-50/60 ring-2 ring-inset ring-blue-500/40'
                          : 'hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${
                          isToday
                            ? 'bg-blue-600 text-white'
                            : isSelected
                              ? 'bg-slate-900 text-white'
                              : 'text-slate-700'
                        }`}
                      >
                        {cell.day}
                      </span>

                      <div className="space-y-1 w-full mt-1">
                        {dayEvents.slice(0, 2).map((ev) => {
                          const meta = CATEGORY_META[ev.category];
                          return (
                            <div
                              key={ev.id}
                              className={`hidden sm:block text-[10px] font-semibold px-1.5 py-0.5 rounded border truncate ${meta.pill}`}
                            >
                              {ev.title}
                            </div>
                          );
                        })}
                        {dayEvents.length > 0 && (
                          <div className="flex sm:hidden items-center gap-1 pt-1">
                            {dayEvents.slice(0, 3).map((ev) => (
                              <span
                                key={ev.id}
                                className={`w-1.5 h-1.5 rounded-full ${CATEGORY_META[ev.category].dot}`}
                              />
                            ))}
                          </div>
                        )}
                        {dayEvents.length > 2 && (
                          <span className="hidden sm:block text-[10px] font-bold text-slate-400 pl-1">
                            +{dayEvents.length - 2}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Selected Day
                  </span>
                  <h3 className="text-base font-extrabold text-slate-900">{selectedDateKey}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setNewDate(`${selectedDateKey}T14:00`);
                    setShowAddModal(true);
                  }}
                  className="h-8 px-2.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>

              {selectedDayEvents.length === 0 ? (
                <p className="py-8 text-center text-xs text-slate-500">No events on this date</p>
              ) : (
                <div className="space-y-2.5">
                  {selectedDayEvents.map((ev) => {
                    const meta = CATEGORY_META[ev.category];
                    return (
                      <div
                        key={ev.id}
                        className={`p-3 rounded-xl border border-slate-200 border-l-4 ${meta.border} bg-slate-50/50 space-y-1 text-xs`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${meta.pill}`}>
                            {meta.label}
                          </span>
                          <span className="font-mono text-[11px] text-slate-500">
                            {formatTime(ev.startDate)}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-slate-900">{ev.title}</h4>
                        {ev.description && <p className="text-slate-600">{ev.description}</p>}
                        {ev.location && (
                          <p className="text-[11px] text-slate-500 inline-flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {ev.location}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* AGENDA VIEW */}
        {viewMode === 'agenda' && (
          <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100 shadow-2xs overflow-hidden">
            {sortedAgenda.map((ev) => {
              const meta = CATEGORY_META[ev.category];
              return (
                <div
                  key={ev.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${meta.dot}`} />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${meta.pill}`}>
                          {meta.label}
                        </span>
                        {ev.courseCode && (
                          <span className="font-mono font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                            {ev.courseCode}
                          </span>
                        )}
                        {ev.priority === 'high' && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-rose-600">
                            <AlertCircle className="w-3 h-3" /> Urgent
                          </span>
                        )}
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 mt-1">{ev.title}</h4>
                      {ev.description && <p className="text-slate-500 mt-0.5">{ev.description}</p>}
                    </div>
                  </div>

                  <div className="text-left sm:text-right text-[11px] text-slate-500 shrink-0 pl-5 sm:pl-0">
                    <p className="font-mono font-bold text-slate-800">{extractDateKey(ev.startDate)}</p>
                    <p>{formatTime(ev.startDate)}</p>
                    {ev.location && <p className="text-slate-400">{ev.location}</p>}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Class Block Detail Modal */}
      {selectedBlock && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[2px]"
          onClick={() => setSelectedBlock(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-5 shadow-xl space-y-4 text-xs"
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded">
                    {selectedBlock.courseCode}
                  </span>
                  <span className="uppercase font-bold text-slate-500">{selectedBlock.type}</span>
                </div>
                <h3 className="text-base font-extrabold text-slate-900 mt-1.5">
                  {selectedBlock.courseName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBlock(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5 text-slate-700">
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                <span>
                  <strong>{isAr ? DAY_FULL_AR[selectedBlock.day as DayKey] : selectedBlock.day}</strong>{' '}
                  • {selectedBlock.startTime} – {selectedBlock.endTime}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{selectedBlock.hall}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <User className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{selectedBlock.instructor}</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() =>
                  navigate(`/student/campus/chat?channel=ch-${selectedBlock.courseCode.toLowerCase()}`)
                }
                className="h-9 px-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>{isAr ? 'المحادثة' : 'Channel'}</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/student/campus/materials')}
                className="h-9 px-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{isAr ? 'المواد' : 'Materials'}</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/student/campus/office-hours')}
                className="h-9 px-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <CalendarClock className="w-3.5 h-3.5" />
                <span>{isAr ? 'ساعات' : 'Office Hrs'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Event Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[2px]"
          onClick={() => setShowAddModal(false)}
        >
          <form
            onSubmit={handleAddSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-5 shadow-xl space-y-4 text-xs"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-extrabold text-slate-900">
                {isAr ? 'إضافة حدث للتقويم' : 'Add Calendar Event'}
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Title</label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. Midterm Study Group or Essay Draft"
                className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as EventCategory)}
                  className="w-full h-9 px-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                >
                  <option value="personal">Personal Study</option>
                  <option value="deadline">Deadline</option>
                  <option value="exam">Exam / Quiz</option>
                  <option value="lecture">Lecture</option>
                  <option value="section">Lab / Section</option>
                </select>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Course (optional)</label>
                <input
                  type="text"
                  value={newCourseCode}
                  onChange={(e) => setNewCourseCode(e.target.value)}
                  placeholder="e.g. HUM201"
                  className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Date & Time</label>
                <input
                  type="datetime-local"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full h-9 px-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Location</label>
                <input
                  type="text"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold cursor-pointer"
            >
              {isAr ? 'حفظ في التقويم' : 'Save to Calendar'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

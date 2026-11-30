import React, { useMemo, useState } from 'react';
import { CalendarEvent, EventCategory } from '../../types/calendar';
import {
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  Plus,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  X,
  LayoutGrid,
  List,
} from 'lucide-react';

interface AcademicCalendarProps {
  events: CalendarEvent[];
  onAddEvent: (event: CalendarEvent) => void;
}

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

export const AcademicCalendar: React.FC<AcademicCalendarProps> = ({ events, onAddEvent }) => {
  // Default to Nov 2026 where academic semester events live
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(10); // 0-indexed -> 10 = November
  const [selectedDateKey, setSelectedDateKey] = useState('2026-11-30');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [viewMode, setViewMode] = useState<'month' | 'agenda'>('month');
  const [showAddModal, setShowAddModal] = useState(false);

  // Add event form
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<EventCategory>('personal');
  const [newDate, setNewDate] = useState('2026-11-30T14:00');
  const [newLocation, setNewLocation] = useState('Central Library • Pod S-12');
  const [newCourseCode, setNewCourseCode] = useState('');

  const filteredEvents = useMemo(() => {
    return events.filter((ev) => selectedCategory === 'ALL' || ev.category === selectedCategory);
  }, [events, selectedCategory]);

  const eventsByDate = useMemo(() => {
    const map: Record<string, CalendarEvent[]> = {};
    filteredEvents.forEach((ev) => {
      const key = extractDateKey(ev.startDate);
      if (!map[key]) map[key] = [];
      map[key].push(ev);
    });
    return map;
  }, [filteredEvents]);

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

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const goToday = () => {
    setViewYear(2026);
    setViewMonth(10);
    setSelectedDateKey('2026-11-30');
  };

  const openAddForDate = (dateKey?: string) => {
    const targetKey = dateKey || selectedDateKey;
    setNewDate(`${targetKey}T14:00`);
    setShowAddModal(true);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddEvent({
      id: 'ev-' + Date.now(),
      title: newTitle.trim(),
      category: newCategory,
      startDate: newDate,
      location: newLocation.trim() || undefined,
      courseCode: newCourseCode.trim().toUpperCase() || undefined,
      priority: newCategory === 'deadline' || newCategory === 'exam' ? 'high' : 'medium',
    });
    setSelectedDateKey(extractDateKey(newDate));
    setNewTitle('');
    setNewCourseCode('');
    setShowAddModal(false);
  };

  const selectedDayEvents = eventsByDate[selectedDateKey] || [];
  const sortedAgenda = useMemo(
    () => [...filteredEvents].sort((a, b) => a.startDate.localeCompare(b.startDate)),
    [filteredEvents]
  );

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-[#f8fafc]">
      <div className="max-w-6xl mx-auto space-y-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Academic Calendar
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Track exam dates, submission deadlines, university holidays, and personal study blocks.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="inline-flex p-1 bg-slate-200/75 rounded-xl text-xs font-semibold border border-slate-200">
              <button
                type="button"
                onClick={() => setViewMode('month')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg cursor-pointer ${
                  viewMode === 'month' ? 'bg-white text-slate-900 shadow-2xs font-bold' : 'text-slate-600'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Month</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('agenda')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg cursor-pointer ${
                  viewMode === 'agenda' ? 'bg-white text-slate-900 shadow-2xs font-bold' : 'text-slate-600'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>Agenda</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => openAddForDate()}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-2xs cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Event</span>
            </button>
          </div>
        </div>

        {/* Category Filter Strip */}
        <div className="flex items-center gap-1.5 flex-wrap text-xs">
          <button
            type="button"
            onClick={() => setSelectedCategory('ALL')}
            className={`px-3 py-1.5 rounded-xl font-semibold border cursor-pointer ${
              selectedCategory === 'ALL'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            All ({events.length})
          </button>
          {(Object.keys(CATEGORY_META) as EventCategory[]).map((cat) => {
            const meta = CATEGORY_META[cat];
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold border cursor-pointer ${
                  active
                    ? 'bg-blue-50 text-blue-700 border-blue-300'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${meta.dot}`} />
                <span>{meta.label}</span>
              </button>
            );
          })}
        </div>

        {viewMode === 'month' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* LEFT: Month Grid (8 cols) */}
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl shadow-2xs overflow-hidden">
              {/* Month Toolbar */}
              <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-base font-extrabold text-slate-900">
                  {MONTH_NAMES[viewMonth]} {viewYear}
                </h2>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={goToday}
                    className="h-8 px-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                  >
                    Today
                  </button>
                  <button
                    type="button"
                    onClick={prevMonth}
                    aria-label="Previous month"
                    className="h-8 w-8 rounded-lg border border-slate-200 hover:bg-slate-50 flex items-center justify-center text-slate-600 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextMonth}
                    aria-label="Next month"
                    className="h-8 w-8 rounded-lg border border-slate-200 hover:bg-slate-50 flex items-center justify-center text-slate-600 cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Weekday Headers */}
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

              {/* Calendar Day Cells */}
              <div className="grid grid-cols-7 divide-x divide-y divide-slate-100">
                {calendarCells.map((cell, idx) => {
                  if (!cell.day || !cell.dateKey) {
                    return <div key={idx} className="min-h-[72px] sm:min-h-[96px] bg-slate-50/40" />;
                  }
                  const dayEvents = eventsByDate[cell.dateKey] || [];
                  const isSelected = cell.dateKey === selectedDateKey;
                  const isToday = cell.dateKey === '2026-11-30';

                  return (
                    <button
                      key={cell.dateKey}
                      type="button"
                      onClick={() => setSelectedDateKey(cell.dateKey!)}
                      className={`min-h-[72px] sm:min-h-[96px] p-1.5 sm:p-2 text-left flex flex-col justify-between transition-colors cursor-pointer ${
                        isSelected ? 'bg-blue-50/60 ring-2 ring-inset ring-blue-500/40' : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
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
                      </div>

                      <div className="space-y-1 w-full mt-1">
                        {dayEvents.slice(0, 2).map((ev) => {
                          const meta = CATEGORY_META[ev.category];
                          return (
                            <div
                              key={ev.id}
                              className={`hidden sm:block text-[10px] font-semibold px-1.5 py-0.5 rounded border truncate ${meta.pill}`}
                            >
                              {ev.courseCode ? `${ev.courseCode} ` : ''}
                              {ev.title}
                            </div>
                          );
                        })}
                        {/* Mobile dots */}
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
                            +{dayEvents.length - 2} more
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT: Selected Day Inspector (4 cols) */}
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
                  onClick={() => openAddForDate(selectedDateKey)}
                  className="h-8 px-2.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>

              {selectedDayEvents.length === 0 ? (
                <div className="py-10 text-center space-y-2">
                  <CalendarIcon className="w-7 h-7 text-slate-300 mx-auto" />
                  <p className="text-xs font-semibold text-slate-600">No events on this date</p>
                  <button
                    type="button"
                    onClick={() => openAddForDate(selectedDateKey)}
                    className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
                  >
                    + Add study block or reminder
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {selectedDayEvents.map((ev) => {
                    const meta = CATEGORY_META[ev.category];
                    return (
                      <div
                        key={ev.id}
                        className={`p-3.5 rounded-xl border border-slate-200 border-l-4 ${meta.border} bg-slate-50/50 space-y-1.5 text-xs`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${meta.pill}`}>
                            {meta.label}
                          </span>
                          {ev.courseCode && (
                            <span className="font-mono font-bold text-slate-700">{ev.courseCode}</span>
                          )}
                        </div>
                        <h4 className="text-sm font-bold text-slate-900">{ev.title}</h4>
                        {ev.description && (
                          <p className="text-slate-600 leading-relaxed">{ev.description}</p>
                        )}
                        <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {formatTime(ev.startDate)}
                          </span>
                          {ev.location && (
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {ev.location}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        ) : (
          /* AGENDA VIEW */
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
              <h3 className="text-sm font-extrabold text-slate-900">Add Calendar Event</h3>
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
              Save to Calendar
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

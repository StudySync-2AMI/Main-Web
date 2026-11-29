import React, { useState } from 'react';
import { CalendarEvent, EventCategory } from '../../types/calendar';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  MapPin, 
  Plus, 
  ChevronLeft, 
  ChevronRight, 
  AlertCircle,
  CheckCircle2
} from 'lucide-react';

interface AcademicCalendarProps {
  events: CalendarEvent[];
  onAddEvent: (event: CalendarEvent) => void;
}

export const AcademicCalendar: React.FC<AcademicCalendarProps> = ({ events, onAddEvent }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [showAddModal, setShowAddModal] = useState(false);

  // Form states
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<EventCategory>('personal');
  const [newDate, setNewDate] = useState('2026-11-20T14:00');
  const [newLocation, setNewLocation] = useState('Library Hall');

  const filteredEvents = events.filter((ev) => {
    if (selectedCategory === 'ALL') return true;
    return ev.category === selectedCategory;
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    onAddEvent({
      id: 'ev-' + Date.now(),
      title: newTitle,
      category: newCategory,
      startDate: newDate,
      location: newLocation,
      priority: 'medium',
    });

    setNewTitle('');
    setShowAddModal(false);
  };

  const categoryPills: { id: string; label: string; color: string }[] = [
    { id: 'ALL', label: 'All Events', color: 'bg-slate-100 text-slate-800' },
    { id: 'lecture', label: 'Lectures', color: 'bg-blue-100 text-blue-800' },
    { id: 'section', label: 'Labs / Sections', color: 'bg-emerald-100 text-emerald-800' },
    { id: 'deadline', label: 'Assignment Deadlines', color: 'bg-rose-100 text-rose-800' },
    { id: 'exam', label: 'Exams & Quizzes', color: 'bg-purple-100 text-purple-800' },
    { id: 'personal', label: 'Personal Study', color: 'bg-amber-100 text-amber-800' },
  ];

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50 overflow-hidden">
      {/* Top Bar */}
      <div className="p-6 bg-white border-b border-slate-200 shrink-0">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-teal-600" />
              <span>Academic & Student Calendar</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Synchronized timetable, assignment deadlines, university exam schedule, and personal study sessions.
            </p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Event / Reminder</span>
          </button>
        </div>

        {/* Category Filters */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {categoryPills.map((pill) => (
            <button
              key={pill.id}
              onClick={() => setSelectedCategory(pill.id)}
              className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all ${
                selectedCategory === pill.id
                  ? 'bg-teal-600 text-white font-bold shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>
      </div>

      {/* Events Agenda / Stream */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Events List */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Upcoming Schedule & Deadlines ({filteredEvents.length})
            </h3>

            {filteredEvents.map((ev) => {
              const borderColors: Record<EventCategory, string> = {
                lecture: 'border-l-blue-500 bg-blue-50/30',
                section: 'border-l-emerald-500 bg-emerald-50/30',
                deadline: 'border-l-rose-500 bg-rose-50/30',
                exam: 'border-l-purple-500 bg-purple-50/30',
                holiday: 'border-l-amber-500 bg-amber-50/30',
                personal: 'border-l-teal-500 bg-teal-50/30',
              };

              const badgeColors: Record<EventCategory, string> = {
                lecture: 'bg-blue-100 text-blue-800',
                section: 'bg-emerald-100 text-emerald-800',
                deadline: 'bg-rose-100 text-rose-800',
                exam: 'bg-purple-100 text-purple-800',
                holiday: 'bg-amber-100 text-amber-800',
                personal: 'bg-teal-100 text-teal-800',
              };

              return (
                <div
                  key={ev.id}
                  className={`bg-white border border-slate-200 border-l-4 ${
                    borderColors[ev.category]
                  } rounded-xl p-4 shadow-xs hover:shadow-md transition-all`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span
                          className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                            badgeColors[ev.category]
                          }`}
                        >
                          {ev.category}
                        </span>
                        {ev.courseCode && (
                          <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                            {ev.courseCode}
                          </span>
                        )}
                        {ev.priority === 'high' && (
                          <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> High Priority
                          </span>
                        )}
                      </div>

                      <h4 className="text-sm font-bold text-slate-800">{ev.title}</h4>
                      {ev.description && (
                        <p className="text-xs text-slate-600 mt-1">{ev.description}</p>
                      )}
                    </div>

                    <div className="text-right shrink-0">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                        <Clock className="w-3.5 h-3.5 text-teal-600" />
                        <span>{ev.startDate.replace('T', ' ')}</span>
                      </div>
                      {ev.location && (
                        <div className="flex items-center justify-end gap-1 text-[11px] text-slate-500 mt-1">
                          <MapPin className="w-3 h-3 text-slate-400" />
                          <span>{ev.location}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Academic Mini Calendar & Reminders widget */}
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">
                Fall 2026 Semester Key Dates
              </h4>
              <div className="space-y-2.5 text-xs">
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200 flex justify-between items-center">
                  <span className="text-slate-600">Midterm Exam Week</span>
                  <span className="font-bold text-slate-800">Nov 28 - Dec 5</span>
                </div>
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200 flex justify-between items-center">
                  <span className="text-slate-600">Course Withdrawal Deadline</span>
                  <span className="font-bold text-amber-700">Dec 12, 2026</span>
                </div>
                <div className="p-2 rounded-lg bg-slate-50 border border-slate-200 flex justify-between items-center">
                  <span className="text-slate-600">Final Exams Start</span>
                  <span className="font-bold text-rose-700">Jan 10, 2027</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-teal-500 to-emerald-600 text-white rounded-xl p-4 shadow-md">
              <h4 className="text-sm font-bold mb-1">Study Tip of the Day</h4>
              <p className="text-xs text-teal-50 leading-relaxed">
                Break algorithms review into 25-minute Pomodoro sprints. Use the built-in Focus Timer tool in the sidebar to track your streaks!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Add Event Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-800 text-base">Add Calendar Event / Deadline</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Event Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Study with squad for OS Quiz"
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as EventCategory)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none focus:border-teal-500 bg-white"
                  >
                    <option value="personal">Personal Study</option>
                    <option value="deadline">Assignment Deadline</option>
                    <option value="section">Lab / Section</option>
                    <option value="exam">Quiz / Exam</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Date & Time</label>
                  <input
                    type="datetime-local"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Location / Link</label>
                <input
                  type="text"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  placeholder="e.g. Library Hall 2 / Discord voice"
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold bg-teal-600 hover:bg-teal-700 text-white rounded-lg shadow-sm"
                >
                  Add to Calendar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};


import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Clock, 
  MapPin, 
  MessageSquare, 
  FileText, 
  Check, 
  Plus, 
  Trash2, 
  Calendar, 
  Volume2,
  ArrowRight,
  Bot
} from 'lucide-react';
import { 
  currentUser, 
  sampleMaterials, 
  sampleCalendarEvents, 
  initialMessages, 
  allUsersList 
} from '../data/mockData';
import { mockWeeklyTimetable, mockDirectMessages } from '../data/campusExtendedData';
import { useTranslation } from '../context/LanguageContext';

interface StudentTask {
  id: string;
  title: string;
  courseCode: string;
  due: string;
  done: boolean;
}

const TASKS_STORAGE_KEY = 'studysync_home_tasks_v1';

const DEFAULT_TASKS: StudentTask[] = [
  { id: 't1', title: 'Submit CS301 Assignment #3 (DP & Knapsack)', courseCode: 'CS301', due: 'Fri 11:59 PM', done: false },
  { id: 't2', title: 'Finish xv6 page table trap debugging', courseCode: 'CS302', due: 'Sat', done: false },
  { id: 't3', title: 'Review Lecture 7 DP slides before lab', courseCode: 'CS301', due: 'Completed', done: true },
];

const WEEKDAYS: ('Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday')[] = [
  'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'
];

const WEEKDAYS_AR: Record<string, string> = {
  Sunday: 'الأحد',
  Monday: 'الإثنين',
  Tuesday: 'الثلاثاء',
  Wednesday: 'الأربعاء',
  Thursday: 'الخميس',
};

export const OverviewPage: React.FC = () => {
  const navigate = useNavigate();
  const { language } = useTranslation();
  const isAr = language === 'ar';

  // Default to Sunday if Friday/Saturday, else current day
  const jsDay = new Date().getDay(); // 0=Sun..6=Sat
  const defaultDay = jsDay >= 0 && jsDay <= 4 ? WEEKDAYS[jsDay] : 'Sunday';
  const [selectedDay, setSelectedDay] = useState<string>(defaultDay);

  const [tasks, setTasks] = useState<StudentTask[]>(() => {
    try {
      const saved = localStorage.getItem(TASKS_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return DEFAULT_TASKS;
  });
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCourse, setNewTaskCourse] = useState('CS301');

  useEffect(() => {
    try {
      localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // ignore
    }
  }, [tasks]);

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    setTasks((prev) => [
      {
        id: 'task-' + Date.now(),
        title: newTaskTitle.trim(),
        courseCode: newTaskCourse,
        due: isAr ? 'قريباً' : 'Upcoming',
        done: false,
      },
      ...prev,
    ]);
    setNewTaskTitle('');
  };

  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const dayClasses = mockWeeklyTimetable.filter((b) => b.day === selectedDay);
  const announcements = [
    ...(initialMessages['ch-announcements'] || []).slice(0, 2),
    ...(initialMessages['ch-cs301'] || []).filter((m) => m.pinned).slice(0, 1),
  ];

  const recentDms = Object.entries(mockDirectMessages).map(([userId, msgs]) => {
    const user = allUsersList.find((u) => u.id === userId);
    const last = msgs[msgs.length - 1];
    return { user, last };
  }).filter((item) => item.user && item.last);

  const upcomingDeadlines = sampleCalendarEvents.filter(
    (e) => e.category === 'deadline' || e.category === 'exam'
  );

  const displayName = isAr && currentUser.nameAr ? currentUser.nameAr : currentUser.name;

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-slate-50">
      <div className="max-w-6xl mx-auto space-y-5">
        {/* Clean Human Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-1">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {isAr ? `أهلاً ${displayName.split(' ')[0]}` : `Hi ${displayName.split(' ')[0]}`}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              {isAr
                ? 'خريف 2026 • الأسبوع الثامن • علوم الحاسب - الفرقة الثالثة'
                : 'Fall 2026 • Week 8 • Computer Science, Level 3'}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/student/campus/timetable"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg text-xs font-semibold transition-colors"
            >
              <Calendar className="w-3.5 h-3.5 text-slate-500" />
              <span>{isAr ? 'الجدول الكامل' : 'Full Timetable'}</span>
            </Link>
            <Link
              to="/student/campus/copilot"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition-colors shadow-2xs"
            >
              <Bot className="w-3.5 h-3.5" />
              <span>{isAr ? 'اسأل المساعد' : 'Ask Co-Pilot'}</span>
            </Link>
          </div>
        </div>

        {/* Main 3-Column Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
          {/* LEFT / MAIN (2 columns) */}
          <div className="lg:col-span-2 space-y-5 min-w-0">
            {/* 1. Today's Schedule */}
            <section className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-bold text-slate-900">
                  {isAr ? 'محاضرات وسكاشن اليوم' : 'Classes Schedule'}
                </h2>

                <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg overflow-x-auto">
                  {WEEKDAYS.map((day) => (
                    <button
                      key={day}
                      type="button"
                      onClick={() => setSelectedDay(day)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                        selectedDay === day
                          ? 'bg-white text-blue-700 shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {isAr ? WEEKDAYS_AR[day] : day.slice(0, 3)}
                    </button>
                  ))}
                </div>
              </div>

              {dayClasses.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-500">
                  {isAr ? 'لا توجد محاضرات مسجلة في هذا اليوم.' : 'No scheduled classes on this day.'}
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {dayClasses.map((slot) => (
                    <div
                      key={slot.id}
                      className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-slate-50/80 transition-colors"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="w-20 shrink-0 pt-0.5">
                          <span className="text-xs font-bold text-slate-900 font-mono block">
                            {slot.startTime}
                          </span>
                          <span className="text-[11px] text-slate-400 font-mono">
                            {slot.endTime}
                          </span>
                        </div>

                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[11px] font-bold font-mono text-blue-700 bg-blue-50 border border-blue-200 px-1.5 py-0.2 rounded">
                              {slot.courseCode}
                            </span>
                            <span className="text-sm font-semibold text-slate-900 truncate">
                              {slot.courseName}
                            </span>
                            <span className="text-[10px] font-semibold uppercase text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                              {slot.type}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 mt-1">
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-slate-400" />
                              {slot.hall}
                            </span>
                            <span>• {slot.instructor}</span>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => navigate(`/student/campus/chat?channel=ch-${slot.courseCode.toLowerCase()}`)}
                        className="self-start sm:self-center inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-blue-700 hover:bg-blue-50 px-2.5 py-1.5 rounded-lg border border-slate-200 transition-colors cursor-pointer shrink-0"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>{isAr ? 'القناة' : 'Channel'}</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* 2. Personal Tasks & Assignments Checklist */}
            <section className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">
                  {isAr ? 'مهامي والتسليمات القادمة' : 'Tasks & Assignments'}
                </h2>
                <span className="text-[11px] font-semibold text-slate-500">
                  {tasks.filter((t) => !t.done).length} {isAr ? 'متبقية' : 'remaining'}
                </span>
              </div>

              <form onSubmit={handleAddTask} className="p-3 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
                <select
                  value={newTaskCourse}
                  onChange={(e) => setNewTaskCourse(e.target.value)}
                  aria-label="Course code"
                  className="text-xs font-semibold bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-slate-700 focus:outline-none focus:border-blue-500"
                >
                  <option value="CS301">CS301</option>
                  <option value="CS302">CS302</option>
                  <option value="AI304">AI304</option>
                  <option value="IS305">IS305</option>
                  <option value="SE303">SE303</option>
                </select>
                <input
                  type="text"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder={isAr ? 'أضف مهمة جديدة أو تسليم...' : 'Add a task or assignment reminder...'}
                  className="flex-1 min-w-0 text-xs bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  disabled={!newTaskTitle.trim()}
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{isAr ? 'إضافة' : 'Add'}</span>
                </button>
              </form>

              <div className="divide-y divide-slate-100">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className="px-4 py-2.5 flex items-center justify-between gap-3 group hover:bg-slate-50/80 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => toggleTask(task.id)}
                      className="flex items-center gap-3 min-w-0 flex-1 text-left rtl:text-right cursor-pointer"
                    >
                      <span
                        className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                          task.done
                            ? 'bg-blue-600 border-blue-600 text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {task.done && <Check className="w-3 h-3" />}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded shrink-0">
                        {task.courseCode}
                      </span>
                      <span
                        className={`text-xs truncate ${
                          task.done ? 'line-through text-slate-400' : 'text-slate-800 font-medium'
                        }`}
                      >
                        {task.title}
                      </span>
                    </button>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[11px] text-slate-400 hidden sm:inline">{task.due}</span>
                      <button
                        type="button"
                        onClick={() => deleteTask(task.id)}
                        aria-label="Delete task"
                        className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-rose-600 rounded transition-opacity cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 3. Recent Course Materials */}
            <section className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">
                  {isAr ? 'أحدث الملفات والمحاضرات المرفوعة' : 'Recently Uploaded Files'}
                </h2>
                <Link
                  to="/student/campus/materials"
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
                >
                  <span>{isAr ? 'كل الملفات' : 'All files'}</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </Link>
              </div>

              <div className="divide-y divide-slate-100">
                {sampleMaterials.slice(0, 4).map((mat) => (
                  <Link
                    key={mat.id}
                    to="/student/campus/materials"
                    className="px-4 py-3 flex items-center justify-between gap-3 hover:bg-slate-50/80 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="p-2 rounded-lg bg-slate-100 text-slate-600 shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-900 truncate">{mat.title}</p>
                        <p className="text-[11px] text-slate-500 truncate mt-0.5">
                          <span className="font-mono font-semibold text-blue-700">{mat.courseCode}</span> • {mat.uploadedBy} • {mat.fileSize}
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold uppercase text-slate-500 bg-slate-100 px-2 py-0.5 rounded shrink-0">
                      {mat.fileType}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN (1 column): Notices, DMs, Exams */}
          <div className="space-y-5 min-w-0">
            {/* 1. Latest Announcements */}
            <section className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  <Volume2 className="w-4 h-4 text-amber-600" />
                  <span>{isAr ? 'إعلانات وتنبيهات' : 'Notices & Pinned'}</span>
                </h2>
                <Link to="/student/campus/chat?channel=ch-announcements" className="text-xs font-semibold text-blue-600 hover:underline">
                  {isAr ? 'عرض الكل' : 'View all'}
                </Link>
              </div>

              <div className="divide-y divide-slate-100">
                {announcements.map((msg) => (
                  <button
                    key={msg.id}
                    type="button"
                    onClick={() => navigate(`/student/campus/chat?channel=${msg.channelId}`)}
                    className="w-full p-3.5 text-left rtl:text-right hover:bg-slate-50 transition-colors cursor-pointer block"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-bold text-slate-900 truncate">
                        {isAr && msg.sender.nameAr ? msg.sender.nameAr : msg.sender.name}
                      </span>
                      <span className="text-[10px] text-slate-400 shrink-0">{msg.timestamp}</span>
                    </div>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {msg.content}
                    </p>
                  </button>
                ))}
              </div>
            </section>

            {/* 2. Recent Direct Messages */}
            <section className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">
                  {isAr ? 'أحدث الرسائل الخاصة' : 'Recent Messages'}
                </h2>
                <Link to="/student/campus/chat" className="text-xs font-semibold text-blue-600 hover:underline">
                  {isAr ? 'فتح الشات' : 'Open Chat'}
                </Link>
              </div>

              <div className="divide-y divide-slate-100">
                {recentDms.map(({ user, last }) => (
                  <button
                    key={user!.id}
                    type="button"
                    onClick={() => navigate(`/student/campus/chat?dm=${user!.id}`)}
                    className="w-full p-3 flex items-start gap-2.5 text-left rtl:text-right hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <img
                      src={user!.avatar}
                      alt={user!.name}
                      className="w-8 h-8 rounded-lg object-cover ring-1 ring-slate-200 shrink-0 mt-0.5"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-slate-900 truncate">
                          {isAr && user!.nameAr ? user!.nameAr : user!.name}
                        </span>
                        <span className="text-[10px] text-slate-400 shrink-0">{last.timestamp}</span>
                      </div>
                      <p className="text-xs text-slate-500 truncate mt-0.5">{last.text}</p>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* 3. Upcoming Deadlines & Exams */}
            <section className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">
                  {isAr ? 'مواعيد الامتحانات والتسليمات' : 'Deadlines & Exams'}
                </h2>
                <Link to="/student/campus/calendar" className="text-xs font-semibold text-blue-600 hover:underline">
                  {isAr ? 'التقويم' : 'Calendar'}
                </Link>
              </div>

              <div className="divide-y divide-slate-100">
                {upcomingDeadlines.map((ev) => (
                  <div key={ev.id} className="p-3.5 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-900 truncate">{ev.title}</span>
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 ${
                          ev.category === 'exam'
                            ? 'bg-rose-50 text-rose-700 border border-rose-200'
                            : 'bg-amber-50 text-amber-800 border border-amber-200'
                        }`}
                      >
                        {ev.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-slate-500">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span>{ev.startDate.replace('T', ' • ').slice(0, 18)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

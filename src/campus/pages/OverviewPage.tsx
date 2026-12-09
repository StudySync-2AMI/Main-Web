import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Bot,
  Calendar,
  Check,
  Clock,
  Compass,
  FileText,
  MapPin,
  Megaphone,
  Plus,
  QrCode,
  Timer,
  Trash2,
} from 'lucide-react';
import { ArchivalStampBadge, DotGridBackground } from '../../shared/ui/AtelierPrimitives';
import { CustomSelect } from '../../shared/ui/CustomSelect';
import {
  currentUser,
  sampleCalendarEvents,
} from '../data/mockData';
import {
  DEFAULT_STUDENT_TASKS as DEFAULT_TASKS,
  mockWeeklyTimetable,
  StudentTask,
} from '../data/campusExtendedData';
import { INITIAL_ASSIGNMENTS } from '../components/assignments/assignmentsData';
import { useTranslation } from '../../shared/LanguageContext';
import {
  BROADCASTS_UPDATED_EVENT,
  CourseBroadcast,
  getCourseBroadcasts,
} from '../../shared/courseBroadcastsStore';
import {
  getAllCourseMaterials,
  MATERIALS_UPDATED_EVENT,
} from '../../shared/courseMaterialsStore';
import { CourseMaterial } from '../types/material';
import {
  ATTENDANCE_UPDATED_EVENT,
  AttendanceSession,
  getActiveAttendanceSessions,
} from '../../shared/attendanceSessionStore';

const TASKS_STORAGE_KEY = 'studysync_home_tasks_v1';

const WEEKDAYS: ('Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday')[] = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
];

export const OverviewPage: React.FC = () => {
  const navigate = useNavigate();
  const { t, language } = useTranslation('campus');
  const { t: tFaculty } = useTranslation('faculty');
  const { t: tSis } = useTranslation('sis');
  const isAr = language === 'ar';

  const jsDay = new Date().getDay();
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

  const [materials, setMaterials] = useState<CourseMaterial[]>(() =>
    getAllCourseMaterials()
  );
  const [broadcasts, setBroadcasts] = useState<CourseBroadcast[]>(() =>
    getCourseBroadcasts()
  );
  const [activeSessions, setActiveSessions] = useState<AttendanceSession[]>(() =>
    getActiveAttendanceSessions()
  );

  useEffect(() => {
    try {
      localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // ignore
    }
  }, [tasks]);

  useEffect(() => {
    const syncAll = () => {
      setMaterials(getAllCourseMaterials());
      setBroadcasts(getCourseBroadcasts());
      setActiveSessions(getActiveAttendanceSessions());
    };
    window.addEventListener(MATERIALS_UPDATED_EVENT, syncAll);
    window.addEventListener(BROADCASTS_UPDATED_EVENT, syncAll);
    window.addEventListener(ATTENDANCE_UPDATED_EVENT, syncAll);
    window.addEventListener('storage', syncAll);
    return () => {
      window.removeEventListener(MATERIALS_UPDATED_EVENT, syncAll);
      window.removeEventListener(BROADCASTS_UPDATED_EVENT, syncAll);
      window.removeEventListener(ATTENDANCE_UPDATED_EVENT, syncAll);
      window.removeEventListener('storage', syncAll);
    };
  }, []);

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    setTasks((prev) => [
      {
        id: 'task-' + Date.now(),
        title: newTaskTitle.trim(),
        courseCode: newTaskCourse,
        due: t('ui.campus_pages_OverviewPage.upcoming'),
        done: false,
      },
      ...prev,
    ]);
    setNewTaskTitle('');
  };

  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item)));
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((item) => item.id !== id));
  };

  const dayClasses = mockWeeklyTimetable.filter((b) => b.day === selectedDay);

  const pendingAssignments = useMemo(
    () =>
      INITIAL_ASSIGNMENTS.filter(
        (a) => a.status === 'pending' || a.status === 'overdue'
      ).slice(0, 4),
    []
  );

  const upcomingExams = useMemo(
    () =>
      sampleCalendarEvents
        .filter((e) => e.category === 'exam' || e.category === 'deadline')
        .slice(0, 3),
    []
  );

  const displayName = isAr && currentUser.nameAr ? currentUser.nameAr : currentUser.name;

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-slate-50">
      <div className="max-w-6xl mx-auto space-y-5">
        {/* Dot-Grid Hero Header + Quick Actions */}
        <DotGridBackground className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-2xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <ArchivalStampBadge label="89% ATT" tone="sage" />
                <ArchivalStampBadge label="8D STREAK" tone="amber" />
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                {t('ui.campus_pages_OverviewPage.hi', { v0: displayName.split(' ')[0] })}
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                {t('ui.campus_pages_OverviewPage.fall_2026_week_8_computer_scienc')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Link
                to="/student/campus/courses"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg text-xs font-semibold transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5 text-blue-600" />
                <span>{tFaculty('ui.faculty_components_Sidebar.my_courses')}</span>
              </Link>
              <Link
                to="/student/campus/focus"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg text-xs font-semibold transition-colors"
              >
                <Timer className="w-3.5 h-3.5 text-emerald-600" />
                <span>{t('ui.campus_components_layout_Sidebar.focus_timer')}</span>
              </Link>
              <Link
                to="/student/campus/tracks"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg text-xs font-semibold transition-colors"
              >
                <Compass className="w-3.5 h-3.5 text-amber-600" />
                <span>{t('ui.campus_components_layout_Sidebar.career_tracks')}</span>
              </Link>
              <Link
                to="/student/campus/timetable"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg text-xs font-semibold transition-colors"
              >
                <Calendar className="w-3.5 h-3.5 text-slate-500" />
                <span>{t('ui.campus_pages_OverviewPage.full_timetable')}</span>
              </Link>
              <Link
                to="/student/campus/copilot"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition-colors shadow-2xs"
              >
                <Bot className="w-3.5 h-3.5" />
                <span>{t('ui.campus_pages_OverviewPage.ask_co_pilot')}</span>
              </Link>
            </div>
          </div>
        </DotGridBackground>

        {/* Live Active QR Attendance Banner (synced with Faculty) */}
        {activeSessions.length > 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
                <QrCode className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-blue-950 truncate">
                  {tSis('ui.sis_pages_AttendancePage.live_qr_sessions_title', {
                    count: activeSessions.length,
                  })}
                </p>
                <p className="text-[11px] text-blue-800 truncate">
                  {activeSessions.map((s) => `${s.courseCode} (${s.code})`).join(' · ')}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                navigate(
                  `/student/campus/courses?course=${activeSessions[0].courseCode}&tab=attendance`
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded-lg text-xs font-bold cursor-pointer shrink-0 self-start sm:self-auto"
            >
              <span>{tSis('ui.sis_pages_AttendancePage.scan_qr_checkin')}</span>
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </button>
          </div>
        )}

        {/* Main 3-Column Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
          {/* LEFT / MAIN (2 columns) */}
          <div className="lg:col-span-2 space-y-5 min-w-0">
            {/* 1. Today's Schedule */}
            <section className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-bold text-slate-900">
                  {t('ui.campus_pages_OverviewPage.classes_schedule')}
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
                      {t(`ui.campus_pages_OverviewPage.weekday_short_${day}`)}
                    </button>
                  ))}
                </div>
              </div>

              {dayClasses.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-500">
                  {t('ui.campus_pages_OverviewPage.no_scheduled_classes_on_this_day')}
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
                        onClick={() =>
                          navigate(`/student/campus/courses?course=${slot.courseCode}`)
                        }
                        className="self-start sm:self-center inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-blue-700 hover:bg-blue-50 px-2.5 py-1.5 rounded-lg border border-slate-200 transition-colors cursor-pointer shrink-0"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{t('nav.myCourses')}</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* 2. Personal Tasks & Study Checklist */}
            <section className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">
                  {t('ui.campus_pages_OverviewPage.tasks_assignments')}
                </h2>
                <span className="text-[11px] font-semibold text-slate-500">
                  {tasks.filter((item) => !item.done).length}{' '}
                  {t('ui.campus_pages_OverviewPage.remaining')}
                </span>
              </div>

              <form
                onSubmit={handleAddTask}
                className="p-3 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2"
              >
                <CustomSelect
                  value={newTaskCourse}
                  onChange={setNewTaskCourse}
                  ariaLabel="Course code"
                  className="w-28 shrink-0"
                  buttonClassName="h-8 font-mono font-bold"
                  options={[
                    { value: 'CS301', label: 'CS301' },
                    { value: 'CS302', label: 'CS302' },
                    { value: 'AI304', label: 'AI304' },
                    { value: 'IS305', label: 'IS305' },
                  ]}
                />
                <input
                  type="text"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  placeholder={t('ui.campus_pages_OverviewPage.add_a_study_task_or_reminder')}
                  className="flex-1 text-xs bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t('ui.campus_pages_OverviewPage.add')}</span>
                </button>
              </form>

              <div className="divide-y divide-slate-100">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className="px-4 py-2.5 flex items-center justify-between gap-3 hover:bg-slate-50/80 transition-colors group"
                  >
                    <button
                      type="button"
                      onClick={() => toggleTask(task.id)}
                      className="flex items-center gap-3 min-w-0 flex-1 text-left rtl:text-right cursor-pointer"
                    >
                      <span
                        className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                          task.done
                            ? 'bg-emerald-600 border-emerald-600 text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {task.done && <Check className="w-3 h-3" />}
                      </span>
                      <span className="text-[11px] font-mono font-bold text-slate-500 shrink-0">
                        {task.courseCode}
                      </span>
                      <span
                        className={`text-xs truncate ${
                          task.done
                            ? 'line-through text-slate-400'
                            : 'text-slate-800 font-medium'
                        }`}
                      >
                        {task.title}
                      </span>
                    </button>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[11px] text-slate-400 hidden sm:inline">
                        {task.due}
                      </span>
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

            {/* 3. Recently Uploaded Course Materials (live-synced from Faculty) */}
            <section className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">
                  {t('ui.campus_pages_OverviewPage.recently_uploaded_files')}
                </h2>
                <Link
                  to="/student/campus/courses"
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
                >
                  <span>{t('ui.campus_pages_OverviewPage.all_files')}</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </Link>
              </div>

              <div className="divide-y divide-slate-100">
                {materials.slice(0, 4).map((mat) => (
                  <Link
                    key={mat.id}
                    to={`/student/campus/courses?course=${mat.courseCode}&tab=materials`}
                    className="px-4 py-3 flex items-center justify-between gap-3 hover:bg-slate-50/80 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="p-2 rounded-lg bg-slate-100 text-slate-600 shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-900 truncate">
                          {mat.title}
                        </p>
                        <p className="text-[11px] text-slate-500 truncate mt-0.5">
                          <span className="font-mono font-semibold text-blue-700">
                            {mat.courseCode}
                          </span>{' '}
                          • {mat.uploadedBy} • {mat.fileSize}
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

          {/* RIGHT COLUMN (1 column): Course Broadcasts, Pending Work, Exams */}
          <div className="space-y-5 min-w-0">
            {/* 1. Doctor & TA Course Updates (live-synced from courseBroadcastsStore) */}
            <section className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  <Megaphone className="w-4 h-4 text-blue-600" />
                  <span>
                    {tFaculty('ui.faculty_pages_MaterialsAndUpdates.course_broadcasts')}
                  </span>
                </h2>
                <Link
                  to="/student/campus/courses"
                  className="text-xs font-semibold text-blue-600 hover:underline"
                >
                  {t('ui.campus_pages_OverviewPage.view_all')}
                </Link>
              </div>

              <div className="divide-y divide-slate-100">
                {broadcasts.slice(0, 4).map((bc) => (
                  <button
                    key={bc.id}
                    type="button"
                    onClick={() =>
                      navigate(`/student/campus/courses?course=${bc.courseCode}&tab=materials`)
                    }
                    className="w-full p-3.5 text-left rtl:text-right hover:bg-slate-50 transition-colors cursor-pointer block space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono font-bold text-blue-700">
                        {bc.courseCode} · {bc.channel === 'ta' ? 'TA' : 'Doctor'}
                      </span>
                      <span className="text-[10px] text-slate-400 shrink-0">
                        {bc.createdAt}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-slate-900 truncate">{bc.title}</p>
                    <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                      {bc.body}
                    </p>
                  </button>
                ))}
              </div>
            </section>

            {/* 2. Pending Coursework & Upcoming Exams */}
            <section className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">
                  {t('ui.campus_pages_OverviewPage.deadlines_exams')}
                </h2>
                <Link
                  to="/student/campus/calendar"
                  className="text-xs font-semibold text-blue-600 hover:underline"
                >
                  {t('ui.campus_pages_OverviewPage.calendar')}
                </Link>
              </div>

              <div className="divide-y divide-slate-100">
                {pendingAssignments.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      navigate(`/student/campus/courses?course=${item.courseCode}&tab=assignments`)
                    }
                    className="w-full p-3.5 text-left rtl:text-right hover:bg-slate-50 transition-colors cursor-pointer block space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-900 truncate">
                        {isAr ? item.titleAr : item.title}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 ${
                          item.status === 'overdue'
                            ? 'bg-rose-50 text-rose-700 border border-rose-200'
                            : 'bg-amber-50 text-amber-800 border border-amber-200'
                        }`}
                      >
                        {item.courseCode}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-slate-500">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span>{isAr ? item.dueTagAr : item.dueTag}</span>
                    </div>
                  </button>
                ))}

                {upcomingExams.map((ev) => (
                  <div key={ev.id} className="p-3.5 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-slate-900 truncate">
                        {ev.title}
                      </span>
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

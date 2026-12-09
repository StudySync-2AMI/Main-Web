import React, { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  BarChart3,
  BookOpen,
  CalendarCheck2,
  Check,
  ClipboardList,
  FolderGit2,
  Search,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { mockFacultyCourses, mockStudentRoster } from '../data/facultyData';
import { INITIAL_SUBMISSIONS } from '../components/assignments/facultyAssignmentsData';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { resolveJoinRequest } from '../../store/slices/enrollmentSlice';
import { selectPendingJoinRequests } from '../../store/selectors';
import { useTranslation } from '../../shared/LanguageContext';
import { useRole } from '../../shared/RoleContext';
import { lazyNamed } from '../../app/routes/lazyNamed';
import { PageLoader } from '../../shared/ui/PageLoader';

const MaterialsAndUpdatesPage = lazyNamed(() => import('./MaterialsAndUpdatesPage'), 'MaterialsAndUpdatesPage');
const AttendancePage = lazyNamed(() => import('./AttendancePage'), 'AttendancePage');
const AssignmentsPage = lazyNamed(() => import('./AssignmentsPage'), 'AssignmentsPage');
const GradingPage = lazyNamed(() => import('./GradingPage'), 'GradingPage');
const AnalyticsPage = lazyNamed(() => import('./AnalyticsPage'), 'AnalyticsPage');

type WorkspaceTab = 'materials' | 'attendance' | 'assignments' | 'grading' | 'analytics';

export const CourseWorkspacePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { t, language } = useTranslation('faculty');
  const { role } = useRole();
  const isAr = language === 'ar';
  const isTA = role === 'ta';

  const paramCourse = searchParams.get('course');
  const rawTab = searchParams.get('tab') as WorkspaceTab | null;
  const parsedTab: WorkspaceTab =
    rawTab && ['materials', 'attendance', 'assignments', 'grading', 'analytics'].includes(rawTab)
      ? rawTab
      : 'materials';

  const selectedCourseCode =
    paramCourse && mockFacultyCourses.some((c) => c.code === paramCourse)
      ? paramCourse
      : null;
  const activeTab: WorkspaceTab =
    parsedTab === 'analytics' && isTA ? 'attendance' : parsedTab;
  const [searchQuery, setSearchQuery] = useState('');
  const dispatch = useAppDispatch();
  const joinRequests = useAppSelector(selectPendingJoinRequests);
  const [showRequestsPanel, setShowRequestsPanel] = useState(false);

  const selectedCourse = useMemo(
    () =>
      selectedCourseCode
        ? mockFacultyCourses.find((c) => c.code === selectedCourseCode) || null
        : null,
    [selectedCourseCode]
  );

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return mockFacultyCourses;
    return mockFacultyCourses.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.titleAr.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleOpenCourse = (code: string) => {
    setSearchParams({ course: code, tab: activeTab });
  };

  const handleBackToCourses = () => {
    setSearchParams({});
  };

  const handleSelectTab = (tab: WorkspaceTab) => {
    if (selectedCourse) {
      setSearchParams({ course: selectedCourse.code, tab });
    }
  };

  const tabs: {
    id: WorkspaceTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    profOnly?: boolean;
  }[] = [
    {
      id: 'materials',
      label: t('ui.faculty_pages_CourseWorkspacePage.tab_materials'),
      icon: FolderGit2,
    },
    {
      id: 'attendance',
      label: t('ui.faculty_pages_CourseWorkspacePage.tab_attendance'),
      icon: CalendarCheck2,
    },
    {
      id: 'assignments',
      label: t('ui.faculty_pages_CourseWorkspacePage.tab_assignments'),
      icon: ClipboardList,
    },
    {
      id: 'grading',
      label: t('ui.faculty_pages_CourseWorkspacePage.tab_grading'),
      icon: Award,
    },
    {
      id: 'analytics',
      label: t('ui.faculty_pages_CourseWorkspacePage.tab_analytics'),
      icon: BarChart3,
      profOnly: true,
    },
  ];

  const visibleTabs = isTA ? tabs.filter((tab) => !tab.profOnly) : tabs;

  // View 1: All Classes Directory (scales cleanly to many courses)
  if (!selectedCourse) {
    return (
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#f8fafc]">
        <div className="max-w-6xl mx-auto space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                {t('nav.myClasses')}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                {t('ui.faculty_pages_CourseWorkspacePage.my_classes_subtitle_faculty')}
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('ui.faculty_pages_CourseWorkspacePage.search_courses')}
                className="w-full h-9 pl-9 pr-3 rtl:pr-9 rtl:pl-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {filteredCourses.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-sm text-slate-500">
              {t('ui.faculty_pages_CourseWorkspacePage.no_courses_found')}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredCourses.map((course) => {
                const pendingGrading = INITIAL_SUBMISSIONS.filter(
                  (s) => s.courseCode === course.code && s.status === 'pending'
                ).length;
                const rosterCount = mockStudentRoster.filter(
                  (s) => s.courseCode === course.code
                ).length;

                return (
                  <button
                    key={course.code}
                    type="button"
                    onClick={() => handleOpenCourse(course.code)}
                    className="group text-left rtl:text-right bg-white border border-slate-200 hover:border-blue-400 rounded-2xl p-5 transition-all shadow-2xs hover:shadow-md cursor-pointer flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                          {course.code}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500">
                          {course.creditHours}{' '}
                          {t('ui.faculty_pages_CourseWorkspacePage.credit_hours')} ·{' '}
                          {course.sectionCount}{' '}
                          {t('ui.faculty_pages_CourseWorkspacePage.sections_count')}
                        </span>
                      </div>

                      <div>
                        <h2 className="text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-1">
                          {isAr ? course.titleAr : course.title}
                        </h2>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {course.schedule[0]?.day} · {course.schedule[0]?.time} ·{' '}
                          {course.schedule[0]?.hall}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100 text-[11px] font-semibold text-slate-600">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100">
                        <Users className="w-3 h-3 text-slate-500" />
                        {course.enrolledStudents}{' '}
                        {t('ui.faculty_pages_CourseWorkspacePage.students_enrolled')}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md ${
                          pendingGrading > 0
                            ? 'bg-amber-50 text-amber-800 border border-amber-200/70'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        <ClipboardList className="w-3 h-3" />
                        {pendingGrading} {t('ui.faculty_pages_CourseWorkspacePage.to_grade')}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  // View 2: In-Place Class Workspace
  return (
    <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-[#f8fafc]">
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 shrink-0">
        {/* Row 1: Full Course Identity (no truncation) + Enrollment Meta */}
        <div className="py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={handleBackToCourses}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
              <span>{t('ui.faculty_pages_CourseWorkspacePage.all_courses')}</span>
            </button>

            <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
              <BookOpen className="w-3.5 h-3.5" />
            </div>

            <div className="flex items-center gap-2 min-w-0 flex-wrap">
              <h1 className="text-sm sm:text-base font-bold text-slate-900">
                {isAr ? selectedCourse.titleAr : selectedCourse.title}
              </h1>
              <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 shrink-0">
                {selectedCourse.code}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <p className="hidden md:block text-xs text-slate-500 font-medium">
              {selectedCourse.enrolledStudents}{' '}
              {t('ui.faculty_pages_CourseWorkspacePage.students_enrolled')} ·{' '}
              {selectedCourse.creditHours}{' '}
              {t('ui.faculty_pages_CourseWorkspacePage.credit_hours')} ·{' '}
              {selectedCourse.sectionCount}{' '}
              {t('ui.faculty_pages_CourseWorkspacePage.sections_count')}
            </p>
            {(() => {
              const courseReqs = joinRequests.filter(
                (r) => r.courseCode === selectedCourse.code
              );
              if (courseReqs.length === 0) return null;
              return (
                <button
                  type="button"
                  onClick={() => setShowRequestsPanel((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold cursor-pointer"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>
                    {courseReqs.length} {t('ui.faculty_pages_CourseWorkspacePage.join_requests_badge')}
                  </span>
                </button>
              );
            })()}
          </div>
        </div>

        {/* Inline Faculty Join Requests Approval Bar */}
        {showRequestsPanel &&
          (() => {
            const courseReqs = joinRequests.filter(
              (r) => r.courseCode === selectedCourse.code
            );
            if (courseReqs.length === 0) return null;
            return (
              <div className="py-2.5 border-t border-amber-200 bg-amber-50/60 -mx-4 sm:-mx-6 px-4 sm:px-6 space-y-2">
                {courseReqs.map((req) => (
                  <div
                    key={req.id}
                    className="flex flex-wrap items-center justify-between gap-2 bg-white border border-amber-200 rounded-xl px-3 py-2 text-xs"
                  >
                    <div>
                      <span className="font-bold text-slate-900">{req.studentName}</span>{' '}
                      <span className="font-mono text-slate-500">({req.studentId})</span>
                      {req.note && (
                        <p className="text-[11px] text-slate-500 mt-0.5">{req.note}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(resolveJoinRequest({ requestId: req.id, decision: 'approved' }))
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer"
                      >
                        <Check className="w-3 h-3" />
                        <span>{t('ui.faculty_pages_CourseWorkspacePage.approve')}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(resolveJoinRequest({ requestId: req.id, decision: 'rejected' }))
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                        <span>{t('ui.faculty_pages_CourseWorkspacePage.reject')}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            );
          })()}

        {/* Row 2: Full-Width Equal-Column Tab Bar */}
        <div className="grid grid-cols-2 sm:grid-flow-col sm:auto-cols-fr border-t border-slate-100 -mx-4 sm:-mx-6 px-4 sm:px-6">
          {visibleTabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelectTab(tab.id)}
                className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-2 text-xs font-semibold border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'border-blue-600 text-blue-700 bg-blue-50/40'
                    : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50/60'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <Suspense fallback={<PageLoader />}>
          {activeTab === 'materials' && (
            <MaterialsAndUpdatesPage embeddedCourseCode={selectedCourse.code} />
          )}
          {activeTab === 'attendance' && (
            <AttendancePage embeddedCourseCode={selectedCourse.code} />
          )}
          {activeTab === 'assignments' && (
            <AssignmentsPage embeddedCourseCode={selectedCourse.code} />
          )}
          {activeTab === 'grading' && (
            <GradingPage embeddedCourseCode={selectedCourse.code} />
          )}
          {activeTab === 'analytics' && !isTA && (
            <AnalyticsPage embeddedCourseCode={selectedCourse.code} />
          )}
        </Suspense>
      </div>
    </div>
  );
};

import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  BookOpen,
  BookPlus,
  CalendarCheck2,
  ClipboardList,
  FolderGit2,
  Lock,
  Search,
  Trash2,
  Undo2,
  X,
} from 'lucide-react';
import { CourseSubject } from '../types/material';
import { INITIAL_ASSIGNMENTS } from '../components/assignments/assignmentsData';
import { mockAttendanceRecords, mockYearWorkGrades } from '../../sis/data/academicExtendedData';
import { getAllCourseMaterials } from '../../shared/courseMaterialsStore';
import {
  cancelCourseJoinRequest,
  CourseJoinRequest,
  dropEnrolledCourse,
  ENROLLMENT_UPDATED_EVENT,
  getEnrolledCourses,
  getJoinRequests,
  restoreEnrolledCourse,
} from '../../shared/courseEnrollmentStore';
import { getPersonalArtifacts } from '../../shared/personalVaultStore';
import { useTranslation } from '../../shared/LanguageContext';
import { ArchivalStampBadge, DotGridBackground } from '../../shared/ui/AtelierPrimitives';
import { CustomSelect } from '../../shared/ui/CustomSelect';
import { MaterialsPage } from './MaterialsPage';
import { AssignmentsPage } from './AssignmentsPage';
import { AttendancePage } from '../../sis/pages/AttendancePage';
import { YearWorkGradesPage } from '../../sis/pages/YearWorkGradesPage';
import { CoursePersonalVaultTab } from '../components/courses/CoursePersonalVaultTab';
import { JoinCourseModal } from '../components/courses/JoinCourseModal';

type CourseTab = 'materials' | 'assignments' | 'attendance' | 'grades' | 'vault';
type SortOption = 'default' | 'absence_risk' | 'materials_desc';

export const MyCoursesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { t, language } = useTranslation('campus');
  const { t: tSis } = useTranslation('sis');
  const { t: tFaculty } = useTranslation('faculty');
  const isAr = language === 'ar';

  const paramCourse = searchParams.get('course');
  const rawTab = searchParams.get('tab') as CourseTab | null;
  const initialTab: CourseTab =
    rawTab && ['materials', 'assignments', 'attendance', 'grades', 'vault'].includes(rawTab)
      ? rawTab
      : 'materials';

  const [enrolledCourses, setEnrolledCourses] = useState<CourseSubject[]>(() =>
    getEnrolledCourses()
  );
  const [joinRequests, setJoinRequests] = useState<CourseJoinRequest[]>(() =>
    getJoinRequests().filter((r) => r.status === 'pending')
  );
  const [selectedCode, setSelectedCode] = useState<string | null>(paramCourse);
  const [activeTab, setActiveTab] = useState<CourseTab>(initialTab);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [droppedUndoCode, setDroppedUndoCode] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => {
      setEnrolledCourses(getEnrolledCourses());
      setJoinRequests(getJoinRequests().filter((r) => r.status === 'pending'));
    };
    window.addEventListener(ENROLLMENT_UPDATED_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(ENROLLMENT_UPDATED_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const allMaterials = useMemo(() => getAllCourseMaterials(), []);

  const selectedCourse = useMemo(
    () => (selectedCode ? enrolledCourses.find((c) => c.code === selectedCode) || null : null),
    [selectedCode, enrolledCourses]
  );

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = q
      ? enrolledCourses.filter(
          (c) =>
            c.title.toLowerCase().includes(q) ||
            c.titleAr.toLowerCase().includes(q) ||
            c.code.toLowerCase().includes(q) ||
            c.doctor.toLowerCase().includes(q)
        )
      : [...enrolledCourses];

    if (sortBy === 'absence_risk') {
      list.sort((a, b) => {
        const absA = mockAttendanceRecords.find((r) => r.courseCode === a.code)?.absencePercentage || 0;
        const absB = mockAttendanceRecords.find((r) => r.courseCode === b.code)?.absencePercentage || 0;
        return absB - absA;
      });
    } else if (sortBy === 'materials_desc') {
      list.sort((a, b) => {
        const mA = allMaterials.filter((m) => m.courseCode === a.code).length;
        const mB = allMaterials.filter((m) => m.courseCode === b.code).length;
        return mB - mA;
      });
    }
    return list;
  }, [enrolledCourses, searchQuery, sortBy, allMaterials]);

  const handleOpenCourse = (code: string) => {
    setSelectedCode(code);
    setSearchParams({ course: code, tab: activeTab });
  };

  const handleBackToCourses = () => {
    setSelectedCode(null);
    setSearchParams({});
  };

  const handleSelectTab = (tab: CourseTab) => {
    setActiveTab(tab);
    if (selectedCourse) {
      setSearchParams({ course: selectedCourse.code, tab });
    }
  };

  const handleDropCourse = (code: string) => {
    dropEnrolledCourse(code);
    setDroppedUndoCode(code);
    handleBackToCourses();
  };

  const tabs: { id: CourseTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'materials', label: t('nav.materials'), icon: FolderGit2 },
    { id: 'assignments', label: t('nav.assignments'), icon: ClipboardList },
    { id: 'attendance', label: tSis('nav.attendance'), icon: CalendarCheck2 },
    { id: 'grades', label: tSis('nav.yearWork'), icon: Award },
    { id: 'vault', label: t('ui.campus_components_Vault.tab_label'), icon: Lock },
  ];

  // View 1: All Courses Directory
  if (!selectedCourse) {
    return (
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#f8fafc]">
        <div className="max-w-6xl mx-auto space-y-5">
          {/* Dot-Grid Hero Banner */}
          <DotGridBackground className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <ArchivalStampBadge label={`${enrolledCourses.length} ${t('ui.campus_components_JoinCourse.courses_badge')}`} tone="oxford" />
                  <ArchivalStampBadge label={`${enrolledCourses.length * 3} CH`} tone="sage" />
                </div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  {tFaculty('ui.faculty_components_Sidebar.my_courses')}
                </h1>
                <p className="text-xs sm:text-sm text-slate-500">
                  {tFaculty('ui.faculty_pages_CourseWorkspacePage.my_classes_subtitle_student')}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowJoinModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
              >
                <BookPlus className="w-4 h-4" />
                <span>{t('ui.campus_components_JoinCourse.join_btn')}</span>
              </button>
            </div>
          </DotGridBackground>

          {/* Undo Dropped Course Toast */}
          {droppedUndoCode && (
            <div className="bg-slate-900 text-white rounded-xl px-4 py-2.5 flex items-center justify-between text-xs">
              <span>
                {t('ui.campus_components_JoinCourse.dropped_course')}: <strong>{droppedUndoCode}</strong>
              </span>
              <button
                type="button"
                onClick={() => {
                  restoreEnrolledCourse(droppedUndoCode);
                  setDroppedUndoCode(null);
                }}
                className="inline-flex items-center gap-1 font-bold text-amber-300 hover:text-amber-200 cursor-pointer"
              >
                <Undo2 className="w-3.5 h-3.5" />
                <span>{t('ui.campus_components_Vault.undo')}</span>
              </button>
            </div>
          )}

          {/* Pending Join Requests */}
          {joinRequests.length > 0 && (
            <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-4 space-y-2.5">
              <p className="text-xs font-bold text-amber-900">
                {t('ui.campus_components_JoinCourse.pending_requests_title')} ({joinRequests.length})
              </p>
              <div className="flex flex-wrap gap-2">
                {joinRequests.map((req) => (
                  <div
                    key={req.id}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-amber-200 text-xs"
                  >
                    <span className="font-mono font-bold text-blue-700">{req.courseCode}</span>
                    <ArchivalStampBadge label={req.status} tone="amber" />
                    <button
                      type="button"
                      onClick={() => cancelCourseJoinRequest(req.id)}
                      aria-label="Cancel request"
                      className="text-slate-400 hover:text-rose-600 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Search & Sort Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={tFaculty('ui.faculty_pages_CourseWorkspacePage.search_courses')}
                className="w-full h-9 pl-9 pr-3 rtl:pr-9 rtl:pl-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
              />
            </div>

            <CustomSelect
              value={sortBy}
              onChange={(val) => setSortBy(val as SortOption)}
              menuAlign="end"
              className="w-48 shrink-0"
              options={[
                { value: 'default', label: t('ui.campus_components_JoinCourse.sort_default') },
                { value: 'absence_risk', label: t('ui.campus_components_JoinCourse.sort_absence') },
                { value: 'materials_desc', label: t('ui.campus_components_JoinCourse.sort_materials') },
              ]}
            />
          </div>

          {filteredCourses.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-sm text-slate-500">
              {tFaculty('ui.faculty_pages_CourseWorkspacePage.no_courses_found')}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredCourses.map((course) => {
                const matCount = allMaterials.filter((m) => m.courseCode === course.code).length;
                const todoCount = INITIAL_ASSIGNMENTS.filter(
                  (a) =>
                    a.courseCode === course.code &&
                    (a.status === 'pending' || a.status === 'overdue')
                ).length;
                const vaultCount = getPersonalArtifacts(course.code).length;
                const att = mockAttendanceRecords.find((r) => r.courseCode === course.code);
                const absPct = att ? att.absencePercentage : 0;
                const attPct = att ? Math.max(0, 100 - absPct) : null;
                const grade = mockYearWorkGrades.find((g) => g.courseCode === course.code);
                const hasRisk = absPct >= 15;

                return (
                  <button
                    key={course.code}
                    type="button"
                    onClick={() => handleOpenCourse(course.code)}
                    className={`group text-left rtl:text-right bg-white border rounded-2xl p-5 transition-all shadow-2xs hover:shadow-md cursor-pointer flex flex-col justify-between gap-4 border-l-4 ${
                      hasRisk
                        ? 'border-amber-300 border-l-rose-500 hover:border-rose-400'
                        : 'border-slate-200 border-l-blue-600 hover:border-blue-400'
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                          {course.code}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {hasRisk && (
                            <ArchivalStampBadge
                              label={`${absPct}% ABS`}
                              tone="terracotta"
                            />
                          )}
                          {grade && (
                            <span className="text-[11px] font-mono font-bold text-slate-600">
                              {grade.totalYearWork} / 50
                            </span>
                          )}
                        </div>
                      </div>

                      <div>
                        <h2 className="text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-1">
                          {isAr ? course.titleAr : course.title}
                        </h2>
                        <p className="text-xs text-slate-500 mt-0.5 truncate">
                          {course.doctor} · {course.department}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100 text-[11px] font-semibold text-slate-600">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100">
                        <FolderGit2 className="w-3 h-3 text-slate-500" />
                        {matCount} {tFaculty('ui.faculty_pages_CourseWorkspacePage.materials_count')}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md ${
                          todoCount > 0
                            ? 'bg-amber-50 text-amber-800 border border-amber-200/70'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        <ClipboardList className="w-3 h-3" />
                        {todoCount} {tFaculty('ui.faculty_pages_CourseWorkspacePage.pending_tasks')}
                      </span>
                      {vaultCount > 0 && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 border border-rose-200/70">
                          <Lock className="w-3 h-3" />
                          {vaultCount}
                        </span>
                      )}
                      {attPct !== null && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                          {attPct}% {tFaculty('ui.faculty_pages_CourseWorkspacePage.attendance_rate')}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {showJoinModal && (
          <JoinCourseModal
            enrolledCodes={enrolledCourses.map((c) => c.code)}
            pendingCodes={joinRequests.map((r) => r.courseCode)}
            onClose={() => setShowJoinModal(false)}
            onSubmitted={() => {}}
          />
        )}
      </div>
    );
  }

  // View 2: In-Place Course Workspace
  return (
    <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-[#f8fafc]">
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 shrink-0">
        {/* Row 1: Full Course Identity + Drop Course */}
        <div className="py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={handleBackToCourses}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
              <span>{tFaculty('ui.faculty_pages_CourseWorkspacePage.all_courses')}</span>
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
              {selectedCourse.doctor} · {selectedCourse.department}
            </p>
            <button
              type="button"
              onClick={() => handleDropCourse(selectedCourse.code)}
              title={t('ui.campus_components_JoinCourse.drop_course')}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50/70 hover:bg-rose-100 text-rose-700 text-xs font-semibold cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {t('ui.campus_components_JoinCourse.drop_course')}
              </span>
            </button>
          </div>
        </div>

        {/* Row 2: Full-Width Equal-Column Tab Bar */}
        <div className="grid grid-cols-2 sm:grid-flow-col sm:auto-cols-fr border-t border-slate-100 -mx-4 sm:-mx-6 px-4 sm:px-6">
          {tabs.map((tab) => {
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
        {activeTab === 'materials' && (
          <MaterialsPage embeddedCourseCode={selectedCourse.code} />
        )}
        {activeTab === 'assignments' && (
          <AssignmentsPage embeddedCourseCode={selectedCourse.code} />
        )}
        {activeTab === 'attendance' && (
          <AttendancePage embeddedCourseCode={selectedCourse.code} />
        )}
        {activeTab === 'grades' && (
          <YearWorkGradesPage embeddedCourseCode={selectedCourse.code} />
        )}
        {activeTab === 'vault' && (
          <CoursePersonalVaultTab courseCode={selectedCourse.code} />
        )}
      </div>
    </div>
  );
};

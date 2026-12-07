import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  BookOpen,
  CalendarCheck2,
  ClipboardList,
  FolderGit2,
  Search,
} from 'lucide-react';
import { sampleCourses } from '../data/mockData';
import { INITIAL_ASSIGNMENTS } from '../components/assignments/assignmentsData';
import { mockAttendanceRecords, mockYearWorkGrades } from '../../sis/data/academicExtendedData';
import { getAllCourseMaterials } from '../../shared/courseMaterialsStore';
import { useTranslation } from '../../shared/LanguageContext';
import { MaterialsPage } from './MaterialsPage';
import { AssignmentsPage } from './AssignmentsPage';
import { AttendancePage } from '../../sis/pages/AttendancePage';
import { YearWorkGradesPage } from '../../sis/pages/YearWorkGradesPage';

type CourseTab = 'materials' | 'assignments' | 'attendance' | 'grades';

export const MyCoursesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { t, language } = useTranslation('campus');
  const { t: tSis } = useTranslation('sis');
  const { t: tFaculty } = useTranslation('faculty');
  const isAr = language === 'ar';

  const paramCourse = searchParams.get('course');
  const rawTab = searchParams.get('tab') as CourseTab | null;
  const initialTab: CourseTab =
    rawTab && ['materials', 'assignments', 'attendance', 'grades'].includes(rawTab)
      ? rawTab
      : 'materials';

  const [selectedCode, setSelectedCode] = useState<string | null>(
    paramCourse && sampleCourses.some((c) => c.code === paramCourse) ? paramCourse : null
  );
  const [activeTab, setActiveTab] = useState<CourseTab>(initialTab);
  const [searchQuery, setSearchQuery] = useState('');

  const allMaterials = useMemo(() => getAllCourseMaterials(), []);

  const selectedCourse = useMemo(
    () => (selectedCode ? sampleCourses.find((c) => c.code === selectedCode) || null : null),
    [selectedCode]
  );

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return sampleCourses;
    return sampleCourses.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.titleAr.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.doctor.toLowerCase().includes(q)
    );
  }, [searchQuery]);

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

  const tabs: { id: CourseTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'materials', label: t('nav.materials'), icon: FolderGit2 },
    { id: 'assignments', label: t('nav.assignments'), icon: ClipboardList },
    { id: 'attendance', label: tSis('nav.attendance'), icon: CalendarCheck2 },
    { id: 'grades', label: tSis('nav.yearWork'), icon: Award },
  ];

  // View 1: All Courses Directory
  if (!selectedCourse) {
    return (
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#f8fafc]">
        <div className="max-w-6xl mx-auto space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                {t('nav.myCourses')}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                {tFaculty('ui.faculty_pages_CourseWorkspacePage.my_classes_subtitle_student')}
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={tFaculty('ui.faculty_pages_CourseWorkspacePage.search_courses')}
                className="w-full h-9 pl-9 pr-3 rtl:pr-9 rtl:pl-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
              />
            </div>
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
                const att = mockAttendanceRecords.find((r) => r.courseCode === course.code);
                const attPct = att ? Math.max(0, 100 - att.absencePercentage) : null;
                const grade = mockYearWorkGrades.find((g) => g.courseCode === course.code);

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
                        {grade && (
                          <span className="text-[11px] font-mono font-bold text-slate-600">
                            {grade.totalYearWork} / 50
                          </span>
                        )}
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
      </div>
    );
  }

  // View 2: In-Place Course Workspace
  return (
    <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-[#f8fafc]">
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 shrink-0">
        {/* Row 1: Full Course Identity (no truncation) + Instructor Meta */}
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

          <p className="text-xs text-slate-500 font-medium shrink-0">
            {selectedCourse.doctor} · {selectedCourse.department}
          </p>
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
      </div>
    </div>
  );
};

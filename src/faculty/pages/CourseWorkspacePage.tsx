import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CalendarCheck2,
  ClipboardList,
  Award,
  MessageSquare,
  BarChart3,
  Users,
  BookOpen,
} from 'lucide-react';
import { mockFacultyCourses } from '../data/facultyData';
import { useTranslation } from '../../shared/LanguageContext';
import { useRole } from '../../shared/RoleContext';
import { AttendancePage } from './AttendancePage';
import { AssignmentsPage } from './AssignmentsPage';
import { GradingPage } from './GradingPage';
import { ChatPage } from './ChatPage';
import { AnalyticsPage } from './AnalyticsPage';

type WorkspaceTab = 'attendance' | 'assignments' | 'grading' | 'chat' | 'analytics';

export const CourseWorkspacePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { t, language } = useTranslation('faculty');
  const { role } = useRole();
  const isAr = language === 'ar';
  const isTA = role === 'ta';

  const initialCourse = searchParams.get('course') || mockFacultyCourses[0].code;
  const initialTab = (searchParams.get('tab') as WorkspaceTab) || 'attendance';

  const [selectedCourseCode, setSelectedCourseCode] = useState(initialCourse);
  const [activeTab, setActiveTab] = useState<WorkspaceTab>(
    initialTab === 'analytics' && isTA ? 'attendance' : initialTab
  );

  const selectedCourse = useMemo(
    () =>
      mockFacultyCourses.find((c) => c.code === selectedCourseCode) ||
      mockFacultyCourses[0],
    [selectedCourseCode]
  );

  const handleSelectCourse = (code: string) => {
    setSelectedCourseCode(code);
    setSearchParams({ course: code, tab: activeTab });
  };

  const handleSelectTab = (tab: WorkspaceTab) => {
    setActiveTab(tab);
    setSearchParams({ course: selectedCourse.code, tab });
  };

  const tabs: {
    id: WorkspaceTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    profOnly?: boolean;
  }[] = [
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
      id: 'chat',
      label: t('ui.faculty_pages_CourseWorkspacePage.tab_chat'),
      icon: MessageSquare,
    },
    {
      id: 'analytics',
      label: t('ui.faculty_pages_CourseWorkspacePage.tab_analytics'),
      icon: BarChart3,
      profOnly: true,
    },
  ];

  const visibleTabs = isTA ? tabs.filter((tab) => !tab.profOnly) : tabs;

  return (
    <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-slate-50">
      {/* Course-First Header */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 pt-4 pb-0 shrink-0">
        <div className="max-w-6xl mx-auto space-y-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-3 flex-wrap">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <select
                    value={selectedCourse.code}
                    onChange={(e) => handleSelectCourse(e.target.value)}
                    className="text-base sm:text-lg font-extrabold text-slate-900 bg-transparent border-b border-dashed border-slate-300 focus:outline-none focus:border-blue-600 cursor-pointer pr-2"
                  >
                    {mockFacultyCourses.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.code} — {isAr ? c.titleAr : c.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-0.5">
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    {selectedCourse.enrolledStudents}{' '}
                    {t('ui.faculty_pages_CourseWorkspacePage.students_enrolled')}
                  </span>
                  <span>•</span>
                  <span>
                    {selectedCourse.sectionCount}{' '}
                    {t('ui.faculty_pages_CourseWorkspacePage.sections_count')}
                  </span>
                  <span>•</span>
                  <span>
                    {selectedCourse.creditHours}{' '}
                    {t('ui.faculty_pages_CourseWorkspacePage.credit_hours')}
                  </span>
                </div>
              </div>
            </div>

            {/* Course Quick Pills */}
            <div className="flex flex-wrap gap-1.5">
              {mockFacultyCourses.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => handleSelectCourse(c.code)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    c.code === selectedCourse.code
                      ? 'bg-slate-900 text-white shadow-2xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {c.code}
                </button>
              ))}
            </div>
          </div>

          {/* Course Sub-Navigation Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto pt-1">
            {visibleTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-bold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'border-blue-600 text-blue-700'
                      : 'border-transparent text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Active Course Tab Content */}
      <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
        {activeTab === 'attendance' && (
          <AttendancePage embeddedCourseCode={selectedCourse.code} />
        )}
        {activeTab === 'assignments' && <AssignmentsPage />}
        {activeTab === 'grading' && (
          <GradingPage embeddedCourseCode={selectedCourse.code} />
        )}
        {activeTab === 'chat' && (
          <ChatPage embeddedChannelId={selectedCourse.channelId} />
        )}
        {activeTab === 'analytics' && !isTA && <AnalyticsPage />}
      </div>
    </div>
  );
};


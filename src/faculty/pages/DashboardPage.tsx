import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Users,
  AlertTriangle,
  FileWarning,
  FolderUp,
  MessageSquare,
  UserCheck2,
  ArrowRight,
} from 'lucide-react';
import {
  mockFacultyProfile,
  mockFacultyCourses,
  mockGradeAppeals,
  mockStudentRoster,
  mockAdvisingRequests,
  mockFacultyForumItems,
} from '../data/facultyData';
import { useTranslation } from '../context/LanguageContext';

export const DashboardPage: React.FC = () => {
  const { language } = useTranslation();
  const isAr = language === 'ar';

  const pendingAppeals = mockGradeAppeals.filter((a) => a.status === 'pending');
  const atRiskStudents = mockStudentRoster.filter(
    (s) => s.absentSessions / s.totalSessions > 0.2
  );
  const pendingAdvising = mockAdvisingRequests.filter((r) => r.status !== 'approved');
  const unverifiedQuestions = mockFacultyForumItems.filter((q) => !q.isVerified);

  const displayName = isAr ? mockFacultyProfile.nameAr : mockFacultyProfile.name;

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-slate-50">
      <div className="max-w-6xl mx-auto space-y-5">
        {/* Clean Teaching Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {isAr ? `مرحباً، ${displayName}` : `Welcome, ${displayName}`}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              {mockFacultyProfile.officeLocation} • {mockFacultyProfile.officeHours}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/faculty/attendance"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg text-xs font-semibold transition-colors"
            >
              <span>{isAr ? 'تسجيل الحضور' : 'Take Attendance'}</span>
            </Link>
            <Link
              to="/faculty/materials"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition-colors shadow-2xs"
            >
              <FolderUp className="w-3.5 h-3.5" />
              <span>{isAr ? 'رفع محاضرة' : 'Upload Material'}</span>
            </Link>
          </div>
        </div>

        {/* Actionable Faculty Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
          {/* LEFT 2 COLS: Teaching Schedule & Pending Actions */}
          <div className="lg:col-span-2 space-y-5 min-w-0">
            {/* Assigned Courses & Teaching Schedule */}
            <section className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">
                  {isAr ? 'المقررات المسندة وجدول المحاضرات' : 'Assigned Courses & Schedule'}
                </h2>
                <span className="text-xs text-slate-500 font-medium">
                  {mockFacultyCourses.length} {isAr ? 'مقررات' : 'courses'}
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {mockFacultyCourses.map((course) => (
                  <div
                    key={course.code}
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[11px] font-mono font-bold bg-blue-50 text-blue-700 border border-blue-200 px-1.5 py-0.5 rounded">
                          {course.code}
                        </span>
                        <span className="text-sm font-bold text-slate-900">
                          {isAr ? course.titleAr : course.title}
                        </span>
                        <span className="text-[11px] text-slate-500 inline-flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {course.enrolledStudents}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                        {course.schedule.map((slot, i) => (
                          <span key={i} className="inline-flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-slate-400" />
                            <span>
                              {slot.day} {slot.time} • {slot.hall} ({slot.type})
                            </span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <Link
                        to={`/faculty/attendance?course=${course.code}`}
                        className="px-2.5 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
                      >
                        {isAr ? 'الغياب' : 'Roster'}
                      </Link>
                      <Link
                        to={`/faculty/chat?channel=${course.channelId}`}
                        className="px-2.5 py-1.5 text-xs font-semibold bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 rounded-lg transition-colors inline-flex items-center gap-1"
                      >
                        <MessageSquare className="w-3 h-3" />
                        <span>{isAr ? 'القناة' : 'Channel'}</span>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Pending Grade Appeals (Correlated with SIS Portal) */}
            <section className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  <FileWarning className="w-4 h-4 text-amber-600" />
                  <span>{isAr ? 'طلبات التظلم الواردة من بوابة الطالب' : 'Pending Grade Appeals (from SIS)'}</span>
                </h2>
                <Link to="/faculty/grading" className="text-xs font-semibold text-blue-600 hover:underline inline-flex items-center gap-1">
                  <span>{isAr ? 'مراجعة الكل' : 'Review all'}</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </Link>
              </div>

              <div className="divide-y divide-slate-100">
                {pendingAppeals.map((appeal) => (
                  <div key={appeal.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[11px] font-mono font-bold bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded">
                          {appeal.courseCode}
                        </span>
                        <span className="text-xs font-bold text-slate-900">
                          {isAr ? appeal.studentNameAr : appeal.studentName}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400">({appeal.studentId})</span>
                      </div>
                      <p className="text-xs text-slate-600">{appeal.assessment} — Current: {appeal.currentScore}</p>
                      <p className="text-xs text-slate-500 line-clamp-1">{appeal.reason}</p>
                    </div>

                    <Link
                      to="/faculty/grading"
                      className="self-start sm:self-center px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 rounded-lg text-xs font-semibold shrink-0"
                    >
                      {isAr ? 'فحص التظلم' : 'Inspect Appeal'}
                    </Link>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT COL: Debarment Alerts, Advising, Forum */}
          <div className="space-y-5 min-w-0">
            {/* 25% Attendance Alerts */}
            <section className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-rose-600" />
                  <span>{isAr ? 'إنذارات الغياب (تخطي 20%)' : 'Absence Alerts (>20%)'}</span>
                </h2>
                <Link to="/faculty/attendance" className="text-xs font-semibold text-blue-600 hover:underline">
                  {isAr ? 'السجل' : 'Roster'}
                </Link>
              </div>
              <div className="divide-y divide-slate-100">
                {atRiskStudents.map((s) => {
                  const pct = Math.round((s.absentSessions / s.totalSessions) * 100);
                  return (
                    <div key={`${s.studentId}-${s.courseCode}`} className="p-3.5 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900 truncate">
                          {isAr ? s.nameAr : s.name}
                        </p>
                        <p className="text-[11px] text-slate-500 font-mono">
                          {s.courseCode} • {s.absentSessions}/{s.totalSessions} absent
                        </p>
                      </div>
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded shrink-0 ${
                          pct > 25
                            ? 'bg-rose-50 text-rose-700 border border-rose-200'
                            : 'bg-amber-50 text-amber-800 border border-amber-200'
                        }`}
                      >
                        {pct}% {pct > 25 ? (isAr ? 'حرمان' : 'Debarred') : 'Warn'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Advising Approvals */}
            <section className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  <UserCheck2 className="w-4 h-4 text-blue-600" />
                  <span>{isAr ? 'اعتماد تسجيل المرشد' : 'Advising Queue'}</span>
                </h2>
                <Link to="/faculty/advising" className="text-xs font-semibold text-blue-600 hover:underline">
                  {isAr ? 'عرض' : 'Open'}
                </Link>
              </div>
              <div className="divide-y divide-slate-100">
                {pendingAdvising.map((req) => (
                  <Link
                    key={req.id}
                    to="/faculty/advising"
                    className="p-3.5 flex items-center justify-between gap-2 hover:bg-slate-50 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 truncate">
                        {isAr ? req.studentNameAr : req.studentName}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        GPA {req.gpa.toFixed(2)} • {req.requestedCredits}/{req.maxAllowedCredits} hrs
                      </p>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded shrink-0 ${
                        req.status === 'flagged'
                          ? 'bg-rose-50 text-rose-700 border border-rose-200'
                          : 'bg-blue-50 text-blue-700 border border-blue-200'
                      }`}
                    >
                      {req.status === 'flagged' ? 'Overload' : 'Pending'}
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            {/* Unverified Student Questions */}
            <section className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">
                  {isAr ? 'أسئلة بانتظار الاعتماد' : 'Unverified Q&A'}
                </h2>
                <Link to="/faculty/forum" className="text-xs font-semibold text-blue-600 hover:underline">
                  {isAr ? 'المنتدى' : 'Forum'}
                </Link>
              </div>
              <div className="divide-y divide-slate-100">
                {unverifiedQuestions.map((q) => (
                  <Link key={q.id} to="/faculty/forum" className="block p-3.5 hover:bg-slate-50 transition-colors">
                    <span className="text-[10px] font-mono font-bold text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded">
                      {q.courseCode}
                    </span>
                    <p className="text-xs font-semibold text-slate-900 mt-1 line-clamp-2">{q.title}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">by {q.studentName} • {q.createdAt}</p>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};


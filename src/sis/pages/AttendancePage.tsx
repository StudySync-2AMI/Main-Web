import React, { useEffect, useState } from 'react';
import { mockAttendanceRecords } from '../data/academicExtendedData';
import { mockStudentProfile } from '../data/sisData';
import { CourseAttendance } from '../types/academicDetails';
import { useTranslation } from '../../shared/LanguageContext';
import {
  ATTENDANCE_UPDATED_EVENT,
  AttendanceSession,
  AttendanceSessionType,
  checkInWithSessionCode,
  getActiveAttendanceSessions,
  getStudentCourseCheckInTypes,
} from '../../shared/attendanceSessionStore';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  FilePlus,
  ShieldAlert,
  Printer,
  Info,
  CalendarCheck,
  QrCode,
  Smartphone,
} from 'lucide-react';

interface StudentAttendancePageProps {
  embeddedCourseCode?: string;
}

export const AttendancePage: React.FC<StudentAttendancePageProps> = ({
  embeddedCourseCode,
}) => {
  const { t, language } = useTranslation('sis');
  const [records, setRecords] = useState<CourseAttendance[]>(mockAttendanceRecords);
  const [showExcuseModal, setShowExcuseModal] = useState(false);
  const [excuseCourse, setExcuseCourse] = useState(embeddedCourseCode || 'IS305');
  const [excuseReason, setExcuseReason] = useState(() =>
    t('ui.sis_pages_AttendancePage.default_excuse_reason')
  );

  const [showCheckInModal, setShowCheckInModal] = useState(false);
  const [manualCode, setManualCode] = useState('');
  const [activeSessions, setActiveSessions] = useState<AttendanceSession[]>(() =>
    getActiveAttendanceSessions()
  );
  const [checkedInCourses, setCheckedInCourses] = useState<string[]>([]);
  const [checkInFeedback, setCheckInFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const isAr = language === 'ar';

  useEffect(() => {
    const syncSessions = () => {
      const current = getActiveAttendanceSessions();
      setActiveSessions(current);
      const checked = current
        .filter((s) =>
          s.checkedInStudents.some(
            (entry) => entry.studentId === mockStudentProfile.academicId
          )
        )
        .map((s) => s.courseCode);
      setCheckedInCourses((prev) => Array.from(new Set([...prev, ...checked])));
    };

    syncSessions();
    window.addEventListener(ATTENDANCE_UPDATED_EVENT, syncSessions);
    window.addEventListener('storage', syncSessions);
    return () => {
      window.removeEventListener(ATTENDANCE_UPDATED_EVENT, syncSessions);
      window.removeEventListener('storage', syncSessions);
    };
  }, []);

  const sessionTypeLabel = (type: AttendanceSessionType) => {
    if (type === 'lab') return t('ui.sis_pages_AttendancePage.session_type_lab');
    if (type === 'section') return t('ui.sis_pages_AttendancePage.session_type_section');
    return t('ui.sis_pages_AttendancePage.session_type_lecture');
  };

  const applyCourseCheckIn = (courseCode: string) => {
    setCheckedInCourses((prev) =>
      prev.includes(courseCode) ? prev : [...prev, courseCode]
    );
    setRecords((prev) =>
      prev.map((rec) => {
        if (rec.courseCode !== courseCode) return rec;
        const nextTotal = rec.totalLectures + 1;
        const nextAttended = rec.attendedLectures + 1;
        const nextPct = Number(((rec.missedLectures / nextTotal) * 100).toFixed(1));
        const nextStatus: CourseAttendance['warningStatus'] =
          nextPct >= 25
            ? 'denied'
            : nextPct >= 20
            ? 'warning2'
            : nextPct >= 15
            ? 'warning1'
            : 'safe';
        return {
          ...rec,
          totalLectures: nextTotal,
          attendedLectures: nextAttended,
          absencePercentage: nextPct,
          warningStatus: nextStatus,
          lastAttended: new Date().toISOString().slice(0, 10),
        };
      })
    );
  };

  const performCheckIn = (codeToSubmit: string) => {
    const result = checkInWithSessionCode({
      code: codeToSubmit,
      studentId: mockStudentProfile.academicId,
      studentName: mockStudentProfile.fullName,
      studentNameAr: mockStudentProfile.fullNameAr,
    });

    if (!result.ok) {
      const errorKey =
        result.reason === 'expired'
          ? 'ui.sis_pages_AttendancePage.qr_error_expired'
          : result.reason === 'already_checked_in'
          ? 'ui.sis_pages_AttendancePage.qr_error_already_checked_in'
          : 'ui.sis_pages_AttendancePage.qr_error_invalid';
      setCheckInFeedback({ type: 'error', message: t(errorKey) });
      return;
    }

    applyCourseCheckIn(result.session.courseCode);
    setManualCode('');
    setCheckInFeedback({
      type: 'success',
      message: t('ui.sis_pages_AttendancePage.qr_checkin_success', {
        course: result.session.courseCode,
        type: sessionTypeLabel(result.session.sessionType),
      }),
    });
  };

  const handleManualCheckInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performCheckIn(manualCode);
  };

  const handleExcuseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(
      t('ui.sis_pages_AttendancePage.medical_excuse_submitted_success')
    );
    setShowExcuseModal(false);
  };

  useEffect(() => {
    if (embeddedCourseCode) {
      setExcuseCourse(embeddedCourseCode);
    }
  }, [embeddedCourseCode]);

  const visibleRecords = embeddedCourseCode
    ? records.filter((r) => r.courseCode === embeddedCourseCode)
    : records;

  const visibleActiveSessions = embeddedCourseCode
    ? activeSessions.filter((s) => s.courseCode === embeddedCourseCode)
    : activeSessions;

  return (
    <div className={embeddedCourseCode ? 'p-4 sm:p-5 space-y-4 bg-slate-50' : 'flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-slate-50'}>
      {/* Top Banner */}
      {embeddedCourseCode ? (
        <div className="flex flex-wrap items-center justify-end gap-2.5">
          <button
            onClick={() => {
              setCheckInFeedback(null);
              setShowCheckInModal(true);
            }}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
          >
            <QrCode className="w-4 h-4 text-blue-400" />
            <span>{t('ui.sis_pages_AttendancePage.scan_qr_checkin')}</span>
          </button>

          <button
            onClick={() => setShowExcuseModal(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
          >
            <FilePlus className="w-4 h-4" />
            <span>{t('ui.sis_pages_AttendancePage.submit_official_excuse')}</span>
          </button>

          <button
            onClick={() => window.print()}
            className="p-2 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 rounded-xl transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
              {t('ui.sis_pages_AttendancePage.official_attendance_absence_syst')}
            </span>
            <h2 className="text-xl md:text-2xl font-black text-slate-900 mt-2">
              {t('ui.sis_pages_AttendancePage.course_attendance_absence_tracke')}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              {t('ui.sis_pages_AttendancePage.absence_exceeding_25_results_in_')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => {
                setCheckInFeedback(null);
                setShowCheckInModal(true);
              }}
              className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
            >
              <QrCode className="w-4 h-4 text-blue-400" />
              <span>{t('ui.sis_pages_AttendancePage.scan_qr_checkin')}</span>
            </button>

            <button
              onClick={() => setShowExcuseModal(true)}
              className="flex items-center gap-1.5 px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
            >
              <FilePlus className="w-4 h-4" />
              <span>{t('ui.sis_pages_AttendancePage.submit_official_excuse')}</span>
            </button>

            <button
              onClick={() => window.print()}
              className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Live Active QR Sessions Banner */}
      {visibleActiveSessions.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <Smartphone className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div className="space-y-0.5 text-xs">
              <span className="font-bold text-blue-950 block">
                {t('ui.sis_pages_AttendancePage.live_qr_sessions_title', {
                  count: visibleActiveSessions.length,
                })}
              </span>
              <p className="text-[11px] text-blue-800">
                {t('ui.sis_pages_AttendancePage.live_qr_sessions_desc')}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setCheckInFeedback(null);
              setShowCheckInModal(true);
            }}
            className="px-3.5 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold cursor-pointer shrink-0"
          >
            {t('ui.sis_pages_AttendancePage.open_qr_scanner')}
          </button>
        </div>
      )}

      {/* Rules Notice */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-900 flex items-start gap-3">
        <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-bold block">
            {t('ui.sis_pages_AttendancePage.attendance_regulations_warning_t')}
          </span>
          <p className="text-[11px] text-amber-800 leading-relaxed">
            {t('ui.sis_pages_AttendancePage.up_to_15_safe_15_to_20_first_war')}
          </p>
        </div>
      </div>

      {/* Courses Attendance Cards */}
      <div className={embeddedCourseCode ? 'grid grid-cols-1 gap-4' : 'grid grid-cols-1 md:grid-cols-2 gap-4'}>
        {visibleRecords.map((rec) => {
          const isDanger = rec.absencePercentage >= 25;
          const isWarning = rec.absencePercentage >= 15 && rec.absencePercentage < 25;

          return (
            <div
              key={rec.courseCode}
              className={`bg-white border rounded-2xl p-5 shadow-xs transition-all space-y-4 ${
                isDanger
                  ? 'border-rose-400 ring-2 ring-rose-400/20'
                  : isWarning
                  ? 'border-amber-300'
                  : 'border-slate-200'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                      {rec.courseCode}
                    </span>
                    {checkedInCourses.includes(rec.courseCode) && (
                      <>
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                          <CheckCircle2 className="w-3 h-3" />
                          {t('ui.sis_pages_AttendancePage.checked_in_today')}
                        </span>
                        {getStudentCourseCheckInTypes(
                          rec.courseCode,
                          mockStudentProfile.academicId
                        ).map((type) => (
                          <span
                            key={type}
                            className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200"
                          >
                            {sessionTypeLabel(type)}
                          </span>
                        ))}
                      </>
                    )}
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 mt-1.5">{rec.courseName}</h4>
                </div>

                <span
                  className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${
                    isDanger
                      ? 'bg-rose-100 text-rose-800 border-rose-300'
                      : isWarning
                      ? 'bg-amber-100 text-amber-800 border-amber-300'
                      : 'bg-emerald-100 text-emerald-800 border-emerald-300'
                  }`}
                >
                  {isDanger
                    ? (t('ui.sis_pages_AttendancePage.denied_barred'))
                    : isWarning
                    ? (t('ui.sis_pages_AttendancePage.warning_active'))
                    : (t('ui.sis_pages_AttendancePage.safe_standing'))}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold text-slate-600">
                  <span>{t('ui.sis_pages_AttendancePage.absence_rate')}</span>
                  <span className={`font-mono font-bold ${isDanger ? 'text-rose-600' : 'text-slate-800'}`}>
                    {rec.absencePercentage.toFixed(1)}%
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isDanger
                        ? 'bg-rose-500'
                        : isWarning
                        ? 'bg-amber-500'
                        : 'bg-emerald-500'
                    }`}
                    style={{ width: `${Math.min(rec.absencePercentage, 100)}%` }}
                  />
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-center text-xs">
                <div className="bg-slate-50 p-2 rounded-xl border border-slate-200/70">
                  <span className="block text-[10px] text-slate-400 font-bold">{t('ui.sis_pages_AttendancePage.total_sessions')}</span>
                  <span className="font-bold text-slate-800">{rec.totalLectures}</span>
                </div>
                <div className="bg-emerald-50/50 p-2 rounded-xl border border-emerald-200">
                  <span className="block text-[10px] text-emerald-700 font-bold">{t('ui.sis_pages_AttendancePage.attended')}</span>
                  <span className="font-bold text-emerald-800">{rec.attendedLectures}</span>
                </div>
                <div className={`p-2 rounded-xl border ${isDanger ? 'bg-rose-50 border-rose-200' : 'bg-slate-50 border-slate-200'}`}>
                  <span className="block text-[10px] text-slate-400 font-bold">{t('ui.sis_pages_AttendancePage.missed')}</span>
                  <span className={`font-bold ${isDanger ? 'text-rose-700' : 'text-slate-800'}`}>{rec.missedLectures}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Submit Excuse Modal */}
      {showExcuseModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-base">
                {t('ui.sis_pages_AttendancePage.submit_official_excuse')}
              </h3>
              <button
                onClick={() => setShowExcuseModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleExcuseSubmit} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {t('ui.sis_pages_AttendancePage.select_course')}
                </label>
                <select
                  value={excuseCourse}
                  onChange={(e) => setExcuseCourse(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold focus:outline-none focus:border-blue-600"
                >
                  {records.map((r) => (
                    <option key={r.courseCode} value={r.courseCode}>
                      {r.courseCode} - {r.courseName}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {t('ui.sis_pages_AttendancePage.excuse_reason')}
                </label>
                <textarea
                  rows={3}
                  value={excuseReason}
                  onChange={(e) => setExcuseReason(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                />
              </div>

              <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-[11px] text-blue-900 leading-relaxed">
                {t('ui.sis_pages_AttendancePage.official_medical_certificates_mu')}
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowExcuseModal(false)}
                  className="px-4 py-2 font-medium text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
                >
                  {t('common.cancel')}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 font-bold bg-blue-700 hover:bg-blue-800 text-white rounded-xl shadow-sm cursor-pointer"
                >
                  {t('ui.sis_pages_AttendancePage.submit_excuse')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Mobile QR Check-In Modal */}
      {showCheckInModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <QrCode className="w-5 h-5 text-blue-600" />
                <h3 className="font-bold text-slate-900 text-base">
                  {t('ui.sis_pages_AttendancePage.mobile_qr_modal_title')}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowCheckInModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {t('ui.sis_pages_AttendancePage.mobile_qr_modal_desc')}
            </p>

            {checkInFeedback && (
              <div
                className={`p-3 rounded-xl text-xs font-bold border ${
                  checkInFeedback.type === 'success'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-rose-50 border-rose-200 text-rose-800'
                }`}
              >
                {checkInFeedback.message}
              </div>
            )}

            {/* Active Classroom Sessions (Simulates scanning projected QR) */}
            <div className="space-y-2">
              <span className="block text-[11px] font-bold text-slate-500 uppercase tracking-wide">
                {t('ui.sis_pages_AttendancePage.active_classroom_sessions')}
              </span>
              {activeSessions.length === 0 ? (
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500">
                  {t('ui.sis_pages_AttendancePage.no_active_qr_sessions')}
                </div>
              ) : (
                <div className="space-y-2 max-h-44 overflow-y-auto">
                  {activeSessions.map((session) => {
                    const alreadyChecked = session.checkedInStudents.some(
                      (entry) => entry.studentId === mockStudentProfile.academicId
                    );
                    return (
                      <div
                        key={session.id}
                        className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-xs font-extrabold text-slate-900">
                              {session.courseCode}
                            </span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">
                              {sessionTypeLabel(session.sessionType)}
                            </span>
                            {session.sectionLabel && (
                              <span className="text-[10px] font-semibold text-slate-600">
                                {session.sectionLabel}
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500 truncate mt-0.5">
                            {isAr ? session.courseTitleAr : session.courseTitle}
                          </p>
                        </div>
                        <button
                          type="button"
                          disabled={alreadyChecked}
                          onClick={() => performCheckIn(session.code)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 cursor-pointer ${
                            alreadyChecked
                              ? 'bg-emerald-100 text-emerald-700 cursor-default'
                              : 'bg-slate-900 hover:bg-slate-800 text-white'
                          }`}
                        >
                          {alreadyChecked
                            ? t('ui.sis_pages_AttendancePage.checked_in_badge')
                            : t('ui.sis_pages_AttendancePage.tap_to_scan')}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Manual Code Fallback */}
            <form onSubmit={handleManualCheckInSubmit} className="pt-2 border-t border-slate-100 space-y-2 text-xs">
              <label className="block font-bold text-slate-700">
                {t('ui.sis_pages_AttendancePage.enter_session_code_label')}
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={manualCode}
                  onChange={(e) => setManualCode(e.target.value)}
                  placeholder={t('ui.sis_pages_AttendancePage.enter_session_code_placeholder')}
                  className="flex-1 p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-mono text-xs uppercase focus:outline-none focus:border-blue-600"
                />
                <button
                  type="submit"
                  className="px-4 py-2 font-bold bg-blue-700 hover:bg-blue-800 text-white rounded-xl cursor-pointer shrink-0"
                >
                  {t('ui.sis_pages_AttendancePage.verify_checkin')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};


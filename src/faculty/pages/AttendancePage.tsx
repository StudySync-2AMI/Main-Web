import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Check,
  X,
  QrCode,
  AlertTriangle,
  ShieldAlert,
  Copy,
  Clock,
  Smartphone,
  CheckCheck,
  Printer,
  Infinity as InfinityIcon,
  Maximize2,
  Play,
} from 'lucide-react';
import {
  mockFacultyCourses,
  mockFacultyProfile,
  mockStudentRoster,
} from '../data/facultyData';
import { StudentRosterEntry } from '../types/faculty';
import { useTranslation } from '../../shared/LanguageContext';
import {
  ATTENDANCE_UPDATED_EVENT,
  AttendanceSession,
  AttendanceSessionType,
  closeAttendanceSession,
  getActiveAttendanceSessions,
  getCourseQrCheckInMap,
  startAttendanceSession,
} from '../../shared/attendanceSessionStore';
import { SessionQrCode } from '../../shared/ui/SessionQrCode';

interface AttendancePageProps {
  embeddedCourseCode?: string;
}

export const AttendancePage: React.FC<AttendancePageProps> = ({
  embeddedCourseCode,
}) => {
  const [searchParams] = useSearchParams();
  const { t, language } = useTranslation('faculty');
  const isAr = language === 'ar';

  const initialCourse =
    embeddedCourseCode ||
    searchParams.get('course') ||
    mockFacultyCourses[0].code;
  const [selectedCourse, setSelectedCourse] = useState(initialCourse);
  const activeCourseCode = embeddedCourseCode || selectedCourse;

  const [viewScope, setViewScope] = useState<'all' | 'lecture' | 'section'>('all');
  const [sectionFilter, setSectionFilter] = useState<string>('all');
  const [durationInput, setDurationInput] = useState<string>('10');
  const [projectorOpen, setProjectorOpen] = useState(false);

  const [roster, setRoster] = useState<StudentRosterEntry[]>(mockStudentRoster);
  const [activeSessions, setActiveSessions] = useState<AttendanceSession[]>(() =>
    getActiveAttendanceSessions()
  );
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [copiedCode, setCopiedCode] = useState(false);

  const selectedCourseObj = useMemo(
    () =>
      mockFacultyCourses.find((c) => c.code === activeCourseCode) ||
      mockFacultyCourses[0],
    [activeCourseCode]
  );

  const activeSession = useMemo(
    () =>
      activeSessions.find(
        (s) =>
          s.courseCode === activeCourseCode &&
          (s.expiresAt === null || s.expiresAt > nowMs)
      ) || null,
    [activeSessions, activeCourseCode, nowMs]
  );

  useEffect(() => {
    const syncSessions = () => {
      const current = getActiveAttendanceSessions();
      setActiveSessions(current);

      const checkedTypeByCourse = new Map<
        string,
        Map<string, AttendanceSessionType>
      >();
      current.forEach((session) => {
        const existing =
          checkedTypeByCourse.get(session.courseCode) ||
          new Map<string, AttendanceSessionType>();
        session.checkedInStudents.forEach((entry) =>
          existing.set(entry.studentId, session.sessionType)
        );
        checkedTypeByCourse.set(session.courseCode, existing);
      });

      setRoster((prev) =>
        prev.map((student) => {
          const checkedType = checkedTypeByCourse
            .get(student.courseCode)
            ?.get(student.studentId);
          if (checkedType && !student.presentToday) {
            const isLecture = checkedType === 'lecture';
            return {
              ...student,
              presentToday: true,
              attendedSessions: student.attendedSessions + 1,
              absentSessions: Math.max(0, student.absentSessions - 1),
              lecturesAttended: isLecture
                ? student.lecturesAttended + 1
                : student.lecturesAttended,
              sectionsAttended: !isLecture
                ? student.sectionsAttended + 1
                : student.sectionsAttended,
            };
          }
          return student;
        })
      );
    };

    syncSessions();
    window.addEventListener(ATTENDANCE_UPDATED_EVENT, syncSessions);
    window.addEventListener('storage', syncSessions);
    return () => {
      window.removeEventListener(ATTENDANCE_UPDATED_EVENT, syncSessions);
      window.removeEventListener('storage', syncSessions);
    };
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const courseStudents = roster.filter(
    (s) =>
      s.courseCode === activeCourseCode &&
      (sectionFilter === 'all' || s.sectionGroup === sectionFilter)
  );

  const availableSections = useMemo(
    () =>
      Array.from(
        new Set(
          roster
            .filter((s) => s.courseCode === activeCourseCode)
            .map((s) => s.sectionGroup)
        )
      ),
    [roster, activeCourseCode]
  );

  const qrCheckInMap = useMemo(
    () => getCourseQrCheckInMap(activeCourseCode),
    [activeCourseCode, activeSessions]
  );

  const togglePresence = (studentId: string) => {
    setRoster((prev) =>
      prev.map((s) => {
        if (s.studentId !== studentId || s.courseCode !== activeCourseCode) return s;
        const nextPresent = !s.presentToday;
        return {
          ...s,
          presentToday: nextPresent,
          attendedSessions: nextPresent
            ? s.attendedSessions + 1
            : Math.max(0, s.attendedSessions - 1),
          absentSessions: nextPresent
            ? Math.max(0, s.absentSessions - 1)
            : s.absentSessions + 1,
        };
      })
    );
  };

  const launchQrSession = (
    type: AttendanceSessionType,
    hallLabel: string
  ) => {
    const parsedMinutes = Number.parseInt(durationInput.trim(), 10);
    const durationMinutes =
      !Number.isNaN(parsedMinutes) && parsedMinutes > 0 ? parsedMinutes : null;

    startAttendanceSession({
      courseCode: selectedCourseObj.code,
      courseTitle: selectedCourseObj.title,
      courseTitleAr: selectedCourseObj.titleAr,
      sessionType: type,
      sectionLabel: hallLabel,
      durationMinutes,
      createdBy: isAr ? mockFacultyProfile.nameAr : mockFacultyProfile.name,
    });
    setActiveSessions(getActiveAttendanceSessions());
  };

  const handleCloseSession = (sessionId: string) => {
    closeAttendanceSession(sessionId);
    setProjectorOpen(false);
    setActiveSessions(getActiveAttendanceSessions());
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Clipboard may be unavailable in non-HTTPS contexts
    }
  };

  const handlePrintQr = (session: AttendanceSession) => {
    const qrContainer = document.getElementById(`faculty-qr-${session.id}`);
    const svgMarkup = qrContainer?.querySelector('svg')?.outerHTML || '';
    const printWindow = window.open('', '_blank', 'width=640,height=720');
    if (!printWindow) return;

    const courseTitle = isAr ? session.courseTitleAr : session.courseTitle;
    const typeText = sessionTypeLabel(session.sessionType);
    const dir = isAr ? 'rtl' : 'ltr';

    printWindow.document.write(`<!doctype html>
<html dir="${dir}">
<head>
  <meta charset="utf-8" />
  <title>${session.courseCode} - ${session.code}</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; margin: 0; padding: 36px; display: flex; justify-content: center; color: #0f172a; }
    .card { border: 2px solid #cbd5e1; border-radius: 20px; padding: 32px; max-width: 440px; width: 100%; text-align: center; }
    .badge { display: inline-block; background: #2563eb; color: #fff; font-weight: 700; font-size: 13px; padding: 4px 12px; border-radius: 999px; margin-bottom: 12px; }
    h1 { margin: 0 0 6px; font-size: 24px; }
    p { margin: 0 0 18px; color: #475569; font-size: 14px; }
    .qr-wrap { display: inline-flex; padding: 16px; border: 1px solid #e2e8f0; border-radius: 16px; background: #fff; margin: 12px 0 18px; }
    .qr-wrap svg { width: 240px; height: 240px; }
    .code { font-family: ui-monospace, monospace; font-size: 20px; font-weight: 800; letter-spacing: 1px; background: #f8fafc; border: 1px solid #cbd5e1; padding: 10px 16px; border-radius: 10px; display: inline-block; }
    .hint { margin-top: 16px; font-size: 12px; color: #64748b; }
  </style>
</head>
<body>
  <div class="card">
    <div class="badge">${typeText}${session.sectionLabel ? ` • ${session.sectionLabel}` : ''}</div>
    <h1>${session.courseCode}</h1>
    <p>${courseTitle}</p>
    <div class="qr-wrap">${svgMarkup}</div>
    <div><span class="code">${session.code}</span></div>
    <div class="hint">${t('ui.faculty_pages_AttendancePage.qr_scan_instruction')}</div>
  </div>
  <script>window.onload = function() { window.print(); };</script>
</body>
</html>`);
    printWindow.document.close();
  };

  const formatRemaining = (expiresAt: number) => {
    const remainingSec = Math.max(0, Math.floor((expiresAt - nowMs) / 1000));
    const mins = Math.floor(remainingSec / 60);
    const secs = remainingSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const sessionTypeLabel = (type: AttendanceSessionType) => {
    if (type === 'lab') return t('ui.faculty_pages_AttendancePage.session_type_lab');
    if (type === 'section') return t('ui.faculty_pages_AttendancePage.session_type_section');
    return t('ui.faculty_pages_AttendancePage.session_type_lecture');
  };

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-slate-50">
      <div className="max-w-6xl mx-auto space-y-5">
        {/* Standalone Course Selector (hidden when embedded in CourseWorkspacePage) */}
        {!embeddedCourseCode && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 className="text-xl font-extrabold text-slate-900">
                {t('ui.faculty_pages_AttendancePage.attendance_roll_call_debarment')}
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                {t('ui.faculty_pages_AttendancePage.synced_with_student_sis_attendan')}
              </p>
            </div>
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="text-xs font-semibold bg-white border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:border-blue-500"
            >
              {mockFacultyCourses.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} — {isAr ? c.titleAr : c.title}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* 1-Click QR Attendance Session Card */}
        {!activeSession ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <QrCode className="w-4 h-4 text-blue-600" />
                <h2 className="text-sm font-bold text-slate-900">
                  {t('ui.faculty_pages_AttendancePage.quick_start_qr_title')}
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {selectedCourseObj.schedule.map((slot, idx) => (
                  <button
                    key={`${slot.type}-${idx}`}
                    type="button"
                    onClick={() => launchQrSession(slot.type, slot.hall)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold cursor-pointer transition-colors"
                  >
                    <Play className="w-3 h-3 text-blue-400" />
                    <span>
                      {sessionTypeLabel(slot.type)} · {slot.hall}
                    </span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    launchQrSession(
                      'section',
                      sectionFilter !== 'all' ? sectionFilter : ''
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 rounded-xl text-xs font-bold cursor-pointer transition-colors"
                >
                  <Play className="w-3 h-3" />
                  <span>{t('ui.faculty_pages_AttendancePage.session_type_section')}</span>
                </button>
              </div>
            </div>

            {/* Inline Duration Control (presets + manual minutes, 0 = no limit) */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-bold text-slate-500">
                {t('ui.faculty_pages_AttendancePage.validity_window_label')}:
              </span>
              {(['5', '10', '15', '0'] as const).map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setDurationInput(preset)}
                  className={`px-2.5 py-1.5 rounded-lg font-bold border cursor-pointer transition-colors ${
                    durationInput === preset
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {preset === '0'
                    ? t('ui.faculty_pages_AttendancePage.no_time_limit')
                    : `${preset}m`}
                </button>
              ))}
              <input
                type="number"
                min={0}
                max={480}
                value={durationInput}
                onChange={(e) => setDurationInput(e.target.value)}
                aria-label={t('ui.faculty_pages_AttendancePage.validity_window_label')}
                className="w-16 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold text-slate-800 text-center focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>
        ) : (
          <div className="bg-white border border-blue-200 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <SessionQrCode
                id={`faculty-qr-${activeSession.id}`}
                value={activeSession.code}
                size={140}
              />
              <div className="space-y-2 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-600 text-white font-bold text-[11px]">
                    {sessionTypeLabel(activeSession.sessionType)}
                  </span>
                  {activeSession.sectionLabel && (
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-800 font-semibold text-[11px]">
                      {activeSession.sectionLabel}
                    </span>
                  )}
                  {activeSession.expiresAt === null ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-bold text-[11px]">
                      <InfinityIcon className="w-3 h-3" />
                      {t('ui.faculty_pages_AttendancePage.no_time_limit')}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-mono font-bold text-[11px]">
                      <Clock className="w-3 h-3" />
                      {formatRemaining(activeSession.expiresAt)}
                    </span>
                  )}
                </div>

                <div className="font-mono font-extrabold text-base bg-slate-100 px-3 py-1 rounded-lg border border-slate-200 text-slate-900 inline-block">
                  {activeSession.code}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setProjectorOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5 text-blue-400" />
                    <span>{t('ui.faculty_pages_AttendancePage.projector_view')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(activeSession.code)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold cursor-pointer"
                  >
                    {copiedCode ? (
                      <>
                        <CheckCheck className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{t('ui.faculty_pages_AttendancePage.copied')}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t('ui.faculty_pages_AttendancePage.copy_code')}</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePrintQr(activeSession)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5 text-blue-600" />
                    <span>{t('ui.faculty_pages_AttendancePage.print_qr')}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="w-full md:w-auto flex flex-col items-start md:items-end gap-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                <Smartphone className="w-3.5 h-3.5" />
                <span>
                  {t('ui.faculty_pages_AttendancePage.mobile_checkins_count', {
                    count: activeSession.checkedInStudents.length,
                  })}
                </span>
              </div>
              {activeSession.checkedInStudents.length > 0 && (
                <div className="flex flex-wrap gap-1.5 max-w-xs md:justify-end">
                  {activeSession.checkedInStudents.slice(0, 4).map((entry) => (
                    <span
                      key={entry.studentId}
                      className="text-[11px] px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-700 font-medium"
                    >
                      {isAr ? entry.studentNameAr : entry.studentName}
                    </span>
                  ))}
                </div>
              )}
              <button
                type="button"
                onClick={() => handleCloseSession(activeSession.id)}
                className="text-xs text-rose-700 hover:underline font-bold cursor-pointer"
              >
                {t('ui.faculty_pages_AttendancePage.close_qr_session')}
              </button>
            </div>
          </div>
        )}

        {/* Unified View Filter (All / Lectures / Labs & Sections) + Section Group */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-xl px-4 py-2.5 shadow-xs">
          <div className="inline-flex bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs">
            {(
              [
                { id: 'all', label: t('ui.faculty_pages_AttendancePage.view_all_unified') },
                { id: 'lecture', label: t('ui.faculty_pages_AttendancePage.view_lectures_only') },
                { id: 'section', label: t('ui.faculty_pages_AttendancePage.view_sections_labs') },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setViewScope(tab.id)}
                className={`px-3 py-1 rounded-md font-bold transition-all cursor-pointer ${
                  viewScope === tab.id
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="font-bold text-slate-500">
              {t('ui.faculty_pages_AttendancePage.section_filter_label')}
            </span>
            <select
              value={sectionFilter}
              onChange={(e) => setSectionFilter(e.target.value)}
              className="font-semibold bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-800 focus:outline-none focus:border-blue-500"
            >
              <option value="all">{t('ui.faculty_pages_AttendancePage.all_sections')}</option>
              {availableSections.map((sec) => (
                <option key={sec} value={sec}>
                  {sec}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Clean 4-Column Attendance Roster */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
          <table className="w-full text-left rtl:text-right border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="px-4 py-3">{t('ui.faculty_pages_AttendancePage.student')}</th>
                <th className="px-4 py-3">{t('ui.faculty_pages_AttendancePage.absence')}</th>
                <th className="px-4 py-3">{t('ui.faculty_pages_AttendancePage.status')}</th>
                <th className="px-4 py-3 text-right rtl:text-left">
                  {t('ui.faculty_pages_AttendancePage.today')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {courseStudents.map((s) => {
                const scopedAbsent =
                  viewScope === 'lecture'
                    ? s.lecturesTotal - s.lecturesAttended
                    : viewScope === 'section'
                    ? s.sectionsTotal - s.sectionsAttended
                    : s.absentSessions;
                const scopedTotal =
                  viewScope === 'lecture'
                    ? s.lecturesTotal
                    : viewScope === 'section'
                    ? s.sectionsTotal
                    : s.totalSessions;
                const absencePct = Math.round((scopedAbsent / scopedTotal) * 100);
                const attendedPct = 100 - absencePct;
                const isDebarred = absencePct > 25;
                const isFinalWarn = absencePct >= 20 && absencePct <= 25;
                const isFirstWarn = absencePct >= 10 && absencePct < 20;

                return (
                  <tr key={s.studentId} className="hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={s.avatar}
                          alt={isAr ? s.nameAr : s.name}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                        <div>
                          <div className="font-semibold text-slate-900">
                            {isAr ? s.nameAr : s.name}
                          </div>
                          <div className="text-[11px] text-slate-400 font-mono">
                            {s.studentId} • {s.sectionGroup}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="max-w-[180px] space-y-1">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-bold text-slate-800">{absencePct}% {t('ui.faculty_pages_AttendancePage.absence_short')}</span>
                          <span className="text-slate-500">
                            {t('ui.faculty_pages_AttendancePage.lec_sec_summary', {
                              lec: `${s.lecturesAttended}/${s.lecturesTotal}`,
                              sec: `${s.sectionsAttended}/${s.sectionsTotal}`,
                            })}
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              isDebarred
                                ? 'bg-rose-500'
                                : isFinalWarn
                                ? 'bg-amber-500'
                                : 'bg-emerald-500'
                            }`}
                            style={{ width: `${Math.max(0, Math.min(100, attendedPct))}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {isDebarred ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 font-bold">
                          <ShieldAlert className="w-3 h-3" />
                          {t('ui.faculty_pages_AttendancePage.debarred_25')}
                        </span>
                      ) : isFinalWarn ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 font-bold">
                          <AlertTriangle className="w-3 h-3" />
                          {t('ui.faculty_pages_AttendancePage.final_warning')}
                        </span>
                      ) : isFirstWarn ? (
                        <span className="px-2 py-0.5 rounded bg-yellow-50 text-yellow-800 border border-yellow-200 font-semibold">
                          {t('ui.faculty_pages_AttendancePage.1st_warning')}
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                          {t('ui.faculty_pages_AttendancePage.normal')}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right rtl:text-left">
                      <div className="inline-flex items-center justify-end gap-1.5">
                        {s.presentToday && qrCheckInMap[s.studentId] && (
                          <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-bold">
                            QR • {sessionTypeLabel(qrCheckInMap[s.studentId])}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => togglePresence(s.studentId)}
                          className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                            s.presentToday
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                              : 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
                          }`}
                        >
                          {s.presentToday ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <X className="w-3.5 h-3.5" />
                          )}
                          <span>
                            {s.presentToday
                              ? t('ui.faculty_pages_AttendancePage.present')
                              : t('ui.faculty_pages_AttendancePage.absent')}
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Classroom Projector Fullscreen Modal */}
      {projectorOpen && activeSession && (
        <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 text-center space-y-5 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-bold">
                  {sessionTypeLabel(activeSession.sessionType)}
                </span>
                {activeSession.sectionLabel && (
                  <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold">
                    {activeSession.sectionLabel}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setProjectorOpen(false)}
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
              >
                {t('ui.faculty_pages_AttendancePage.exit_projector')}
              </button>
            </div>

            <div>
              <h2 className="text-2xl font-black text-slate-900">
                {activeSession.courseCode}
              </h2>
              <p className="text-sm text-slate-600 font-medium mt-0.5">
                {isAr ? activeSession.courseTitleAr : activeSession.courseTitle}
              </p>
            </div>

            <div className="flex justify-center">
              <SessionQrCode value={activeSession.code} size={260} />
            </div>

            <div className="space-y-2">
              <div className="inline-block font-mono font-black text-xl tracking-wider bg-slate-100 px-5 py-2.5 rounded-2xl border border-slate-200 text-slate-900">
                {activeSession.code}
              </div>
              <div className="flex items-center justify-center gap-3 text-xs font-bold">
                {activeSession.expiresAt === null ? (
                  <span className="inline-flex items-center gap-1 text-emerald-700">
                    <InfinityIcon className="w-4 h-4" />
                    {t('ui.faculty_pages_AttendancePage.no_time_limit')}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-amber-700 font-mono">
                    <Clock className="w-4 h-4" />
                    {formatRemaining(activeSession.expiresAt)}
                  </span>
                )}
                <span className="text-slate-300">•</span>
                <span className="inline-flex items-center gap-1 text-blue-700">
                  <Smartphone className="w-4 h-4" />
                  {t('ui.faculty_pages_AttendancePage.mobile_checkins_count', {
                    count: activeSession.checkedInStudents.length,
                  })}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

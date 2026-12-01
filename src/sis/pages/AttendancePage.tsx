import React, { useState } from 'react';
import { mockAttendanceRecords } from '../data/academicExtendedData';
import { CourseAttendance } from '../types/academicDetails';
import { useTranslation } from '../../shared/LanguageContext';
import { 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  FilePlus, 
  ShieldAlert, 
  Printer, 
  Info,
  CalendarCheck
} from 'lucide-react';

export const AttendancePage: React.FC = () => {
  const { t, language } = useTranslation('sis');
  const [records, setRecords] = useState<CourseAttendance[]>(mockAttendanceRecords);
  const [showExcuseModal, setShowExcuseModal] = useState(false);
  const [excuseCourse, setExcuseCourse] = useState('IS305');
  const [excuseReason, setExcuseReason] = useState(() =>
    t('ui.sis_pages_AttendancePage.default_excuse_reason')
  );

  const isAr = language === 'ar';

  const handleExcuseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(
      t('ui.sis_pages_AttendancePage.medical_excuse_submitted_success')
    );
    setShowExcuseModal(false);
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-slate-50">
      {/* Top Banner */}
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

        <div className="flex items-center gap-3">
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {records.map((rec) => {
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
                  <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                    {rec.courseCode}
                  </span>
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
                  <span className="block text-[10px] text-slate-400 font-bold">{t('ui.sis_pages_AttendancePage.lectures')}</span>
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
    </div>
  );
};


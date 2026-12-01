import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, X, QrCode, AlertTriangle, ShieldAlert, Save } from 'lucide-react';
import { mockFacultyCourses, mockStudentRoster } from '../data/facultyData';
import { StudentRosterEntry } from '../types/faculty';
import { useTranslation } from '../../shared/LanguageContext';

export const AttendancePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { t, language } = useTranslation('faculty');
  const isAr = language === 'ar';

  const initialCourse = searchParams.get('course') || mockFacultyCourses[0].code;
  const [selectedCourse, setSelectedCourse] = useState(initialCourse);
  const [roster, setRoster] = useState<StudentRosterEntry[]>(mockStudentRoster);
  const [sessionCode, setSessionCode] = useState<string | null>(null);
  const [savedBanner, setSavedBanner] = useState(false);

  const courseStudents = roster.filter((s) => s.courseCode === selectedCourse);

  const togglePresence = (studentId: string) => {
    setRoster((prev) =>
      prev.map((s) => {
        if (s.studentId !== studentId || s.courseCode !== selectedCourse) return s;
        const nextPresent = !s.presentToday;
        return {
          ...s,
          presentToday: nextPresent,
          attendedSessions: nextPresent ? s.attendedSessions + 1 : Math.max(0, s.attendedSessions - 1),
          absentSessions: nextPresent ? Math.max(0, s.absentSessions - 1) : s.absentSessions + 1,
        };
      })
    );
  };

  const generateCode = () => {
    const code = `${selectedCourse}-${Math.floor(1000 + Math.random() * 9000)}`;
    setSessionCode(code);
  };

  const handleSaveSession = () => {
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2500);
  };

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-slate-50">
      <div className="max-w-6xl mx-auto space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">
              {t('ui.faculty_pages_AttendancePage.attendance_roll_call_debarment')}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              {t('ui.faculty_pages_AttendancePage.synced_with_student_sis_attendan')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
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

            <button
              type="button"
              onClick={generateCode}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg text-xs font-semibold cursor-pointer"
            >
              <QrCode className="w-3.5 h-3.5 text-blue-600" />
              <span>{t('ui.faculty_pages_AttendancePage.session_code')}</span>
            </button>

            <button
              type="button"
              onClick={handleSaveSession}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{t('ui.faculty_pages_AttendancePage.save_roll_call')}</span>
            </button>
          </div>
        </div>

        {sessionCode && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 flex items-center justify-between text-xs text-blue-900">
            <div>
              <span className="font-bold">{t('ui.faculty_pages_AttendancePage.active_check_in_code')} </span>
              <span className="font-mono font-extrabold text-sm bg-white px-2.5 py-0.5 rounded border border-blue-200 ml-2">
                {sessionCode}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setSessionCode(null)}
              className="text-blue-700 hover:underline font-semibold cursor-pointer"
            >
              {t('ui.faculty_pages_AttendancePage.close')}
            </button>
          </div>
        )}

        {savedBanner && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2.5 text-xs font-semibold text-emerald-800">
            {t('ui.faculty_pages_AttendancePage.attendance_saved_and_synced_with')}
          </div>
        )}

        <div className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-x-auto">
          <table className="w-full text-left rtl:text-right border-collapse text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold">
              <tr>
                <th className="px-4 py-3">{t('ui.faculty_pages_AttendancePage.student')}</th>
                <th className="px-4 py-3">{t('ui.faculty_pages_AttendancePage.academic_id')}</th>
                <th className="px-4 py-3">{t('ui.faculty_pages_AttendancePage.attended_absent')}</th>
                <th className="px-4 py-3">{t('ui.faculty_pages_AttendancePage.absence')}</th>
                <th className="px-4 py-3">{t('ui.faculty_pages_AttendancePage.status')}</th>
                <th className="px-4 py-3 text-right rtl:text-left">{t('ui.faculty_pages_AttendancePage.today')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {courseStudents.map((s) => {
                const pct = Math.round((s.absentSessions / s.totalSessions) * 100);
                const isDebarred = pct > 25;
                const isFinalWarn = pct > 20 && pct <= 25;
                const isFirstWarn = pct > 10 && pct <= 20;

                return (
                  <tr key={s.studentId} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <img src={s.avatar} alt={s.name} className="w-7 h-7 rounded-lg object-cover" />
                        <span className="font-semibold text-slate-900">{isAr ? s.nameAr : s.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono text-slate-600">{s.studentId}</td>
                    <td className="px-4 py-3 font-mono">
                      {s.attendedSessions} / {s.totalSessions}{' '}
                      <span className="text-slate-400">({s.absentSessions} abs)</span>
                    </td>
                    <td className="px-4 py-3 font-mono font-bold">{pct}%</td>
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
                      <button
                        type="button"
                        onClick={() => togglePresence(s.studentId)}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                          s.presentToday
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                            : 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
                        }`}
                      >
                        {s.presentToday ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                        <span>{s.presentToday ? (t('ui.faculty_pages_AttendancePage.present')) : (t('ui.faculty_pages_AttendancePage.absent'))}</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};


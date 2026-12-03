import React, { useState } from 'react';
import { CheckCircle2, XCircle, Save, FileWarning, Lock } from 'lucide-react';
import { mockFacultyCourses, mockStudentRoster, mockGradeAppeals } from '../data/facultyData';
import { StudentRosterEntry, GradeAppealRequest } from '../types/faculty';
import { useTranslation } from '../../shared/LanguageContext';
import { useRole } from '../../shared/RoleContext';

interface GradingPageProps {
  embeddedCourseCode?: string;
}

export const GradingPage: React.FC<GradingPageProps> = ({ embeddedCourseCode }) => {
  const { t, language } = useTranslation('faculty');
  const { role } = useRole();
  const isAr = language === 'ar';
  const isTA = role === 'ta';

  const [tab, setTab] = useState<'yearwork' | 'appeals'>('yearwork');
  const [selectedCourse, setSelectedCourse] = useState(
    embeddedCourseCode || mockFacultyCourses[0].code
  );
  const activeCourse = embeddedCourseCode || selectedCourse;
  const [roster, setRoster] = useState<StudentRosterEntry[]>(mockStudentRoster);
  const [appeals, setAppeals] = useState<GradeAppealRequest[]>(mockGradeAppeals);
  const [publishedBanner, setPublishedBanner] = useState(false);

  const courseStudents = roster.filter((s) => s.courseCode === activeCourse);

  const updateScore = (
    studentId: string,
    field: 'quizScore' | 'midtermScore' | 'labScore',
    value: number,
    max: number
  ) => {
    const clamped = Math.max(0, Math.min(max, isNaN(value) ? 0 : value));
    setRoster((prev) =>
      prev.map((s) =>
        s.studentId === studentId && s.courseCode === activeCourse
          ? { ...s, [field]: clamped }
          : s
      )
    );
  };

  const resolveAppeal = (id: string, status: 'approved' | 'rejected') => {
    setAppeals((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              status,
              resolutionNote:
                status === 'approved'
                  ? 'Re-evaluated; score adjusted in Year-Work sheet.'
                  : 'Original grading rubric confirmed after review.',
            }
          : a
      )
    );
  };

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-slate-50">
      <div className="max-w-6xl mx-auto space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">
              {t('ui.faculty_pages_GradingPage.year_work_grading_appeals')}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              {t('ui.faculty_pages_GradingPage.enter_quiz_midterm_lab_marks_40_')}
            </p>
          </div>

          <div className="flex items-center gap-1 bg-slate-200/70 p-1 rounded-xl text-xs font-semibold self-start">
            <button
              type="button"
              onClick={() => setTab('yearwork')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                tab === 'yearwork' ? 'bg-white text-blue-700 shadow-2xs' : 'text-slate-600'
              }`}
            >
              {t('ui.faculty_pages_GradingPage.year_work_sheet')}
            </button>
            <button
              type="button"
              onClick={() => setTab('appeals')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
                tab === 'appeals' ? 'bg-white text-blue-700 shadow-2xs' : 'text-slate-600'
              }`}
            >
              <span>{t('ui.faculty_pages_GradingPage.grade_appeals')}</span>
              <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-1.5 rounded-full">
                {appeals.filter((a) => a.status === 'pending').length}
              </span>
            </button>
          </div>
        </div>

        {tab === 'yearwork' ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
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
                onClick={() => {
                  setPublishedBanner(true);
                  setTimeout(() => setPublishedBanner(false), 2500);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>
                  {isTA
                    ? t('ui.faculty_pages_GradingPage.save_ta_draft')
                    : t('ui.faculty_pages_GradingPage.publish_to_student_sis')}
                </span>
              </button>
            </div>

            {isTA && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 text-xs font-medium text-amber-900 flex items-center gap-2">
                <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                <span>{t('ui.faculty_pages_GradingPage.ta_grading_notice')}</span>
              </div>
            )}

            {publishedBanner && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2.5 text-xs font-semibold text-emerald-800">
                {isTA
                  ? t('ui.faculty_pages_GradingPage.ta_draft_saved')
                  : t('ui.faculty_pages_GradingPage.year_work_marks_published_to_stu')}
              </div>
            )}

            <div className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-x-auto">
              <table className="w-full text-left rtl:text-right border-collapse text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold">
                  <tr>
                    <th className="px-4 py-3">{t('ui.faculty_pages_GradingPage.student')}</th>
                    <th className="px-4 py-3">{t('ui.faculty_pages_GradingPage.id')}</th>
                    <th className="px-4 py-3">{t('ui.faculty_pages_GradingPage.quiz_10')}</th>
                    <th className="px-4 py-3">{t('ui.faculty_pages_GradingPage.midterm_20')}</th>
                    <th className="px-4 py-3">{t('ui.faculty_pages_GradingPage.lab_10')}</th>
                    <th className="px-4 py-3">{t('ui.faculty_pages_GradingPage.total_40')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {courseStudents.map((s) => {
                    const total = s.quizScore + s.midtermScore + s.labScore;
                    return (
                      <tr key={s.studentId} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3 font-semibold text-slate-900">
                          {isAr ? s.nameAr : s.name}
                        </td>
                        <td className="px-4 py-3 font-mono text-slate-500">{s.studentId}</td>
                        <td className="px-4 py-3">
                          <input
                            type="number"
                            min={0}
                            max={10}
                            value={s.quizScore}
                            onChange={(e) => updateScore(s.studentId, 'quizScore', Number(e.target.value), 10)}
                            className="w-16 px-2 py-1 border border-slate-200 rounded-lg font-mono text-center focus:outline-none focus:border-blue-500"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="number"
                            min={0}
                            max={20}
                            disabled={isTA}
                            value={s.midtermScore}
                            onChange={(e) => updateScore(s.studentId, 'midtermScore', Number(e.target.value), 20)}
                            className={`w-16 px-2 py-1 border border-slate-200 rounded-lg font-mono text-center focus:outline-none ${
                              isTA ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'focus:border-blue-500'
                            }`}
                          />
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="number"
                            min={0}
                            max={10}
                            value={s.labScore}
                            onChange={(e) => updateScore(s.studentId, 'labScore', Number(e.target.value), 10)}
                            className="w-16 px-2 py-1 border border-slate-200 rounded-lg font-mono text-center focus:outline-none focus:border-blue-500"
                          />
                        </td>
                        <td className="px-4 py-3 font-mono font-extrabold text-blue-700">{total} / 40</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div className="space-y-3">
            {appeals.map((appeal) => (
              <div
                key={appeal.id}
                className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-mono font-bold bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded">
                      {appeal.courseCode}
                    </span>
                    <span className="text-sm font-bold text-slate-900">
                      {isAr ? appeal.studentNameAr : appeal.studentName}
                    </span>
                    <span className="text-xs font-mono text-slate-400">#{appeal.studentId}</span>
                    <span className="text-[11px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-mono">
                      Receipt: {appeal.receiptCode} ({appeal.feePaidEgp} EGP)
                    </span>
                  </div>

                  <p className="text-xs font-semibold text-slate-800">
                    <FileWarning className="w-3.5 h-3.5 text-amber-600 inline mr-1" />
                    {appeal.assessment} • Current: <strong>{appeal.currentScore}</strong>
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">{appeal.reason}</p>
                  {appeal.resolutionNote && (
                    <p className="text-xs font-semibold text-blue-700">{appeal.resolutionNote}</p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {appeal.status === 'pending' ? (
                    isTA ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 text-slate-600 border border-slate-200">
                        <Lock className="w-3.5 h-3.5 text-slate-400" />
                        <span>{t('ui.faculty_pages_GradingPage.professor_only_decision')}</span>
                      </span>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => resolveAppeal(appeal.id, 'approved')}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{t('ui.faculty_pages_GradingPage.approve_adjust')}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => resolveAppeal(appeal.id, 'rejected')}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-700 border border-slate-200 rounded-lg text-xs font-semibold cursor-pointer"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          <span>{t('ui.faculty_pages_GradingPage.reject')}</span>
                        </button>
                      </>
                    )
                  ) : (
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-lg border ${
                        appeal.status === 'approved'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-rose-50 text-rose-700 border-rose-200'
                      }`}
                    >
                      {appeal.status.toUpperCase()}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};


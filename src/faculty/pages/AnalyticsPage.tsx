import React, { useEffect, useState } from 'react';
import { AlertTriangle, BarChart3, Send, CheckCircle2, Star } from 'lucide-react';
import { mockStudentRoster } from '../data/facultyData';
import { useTranslation } from '../../shared/LanguageContext';
import {
  FEEDBACK_UPDATED_EVENT,
  getPostExamFeedback,
  PostExamFeedbackItem,
} from '../../shared/postExamFeedbackStore';

const GRADE_DISTRIBUTION = [
  { grade: 'A / A-', count: 68, pct: 26, color: 'bg-emerald-500' },
  { grade: 'B+ / B', count: 94, pct: 36, color: 'bg-blue-500' },
  { grade: 'C+ / C', count: 62, pct: 24, color: 'bg-amber-500' },
  { grade: 'D / F', count: 36, pct: 14, color: 'bg-rose-500' },
];

interface AnalyticsPageProps {
  embeddedCourseCode?: string;
}

export const AnalyticsPage: React.FC<AnalyticsPageProps> = ({
  embeddedCourseCode,
}) => {
  const { t, language } = useTranslation('faculty');
  const isAr = language === 'ar';
  const [nudgedIds, setNudgedIds] = useState<string[]>([]);
  const [feedbackItems, setFeedbackItems] = useState<PostExamFeedbackItem[]>(() =>
    getPostExamFeedback(embeddedCourseCode)
  );

  useEffect(() => {
    const sync = () => setFeedbackItems(getPostExamFeedback(embeddedCourseCode));
    sync();
    window.addEventListener(FEEDBACK_UPDATED_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(FEEDBACK_UPDATED_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, [embeddedCourseCode]);

  const visibleRoster = embeddedCourseCode
    ? mockStudentRoster.filter((s) => s.courseCode === embeddedCourseCode)
    : mockStudentRoster;

  const handleNudge = (key: string) => {
    setNudgedIds((prev) => (prev.includes(key) ? prev : [...prev, key]));
  };

  return (
    <div className={embeddedCourseCode ? 'p-4 sm:p-5 bg-slate-50' : 'flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-slate-50'}>
      <div className="max-w-6xl mx-auto space-y-5">
        {!embeddedCourseCode && (
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">
              {t('ui.faculty_pages_AnalyticsPage.cohort_analytics_early_risk_engi')}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              {t('ui.faculty_pages_AnalyticsPage.identify_at_risk_students_early_')}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
          {/* Early Risk Table */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl shadow-2xs overflow-x-auto">
            <div className="px-4 py-3 border-b border-slate-100 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <h2 className="text-sm font-bold text-slate-900">
                {t('ui.faculty_pages_AnalyticsPage.student_risk_matrix')}
              </h2>
            </div>

            <table className="w-full text-left rtl:text-right border-collapse text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold">
                <tr>
                  <th className="px-4 py-2.5">{t('ui.faculty_pages_AnalyticsPage.student')}</th>
                  <th className="px-4 py-2.5">{t('ui.faculty_pages_AnalyticsPage.course')}</th>
                  <th className="px-4 py-2.5">{t('ui.faculty_pages_AnalyticsPage.absence')}</th>
                  <th className="px-4 py-2.5">{t('ui.faculty_pages_AnalyticsPage.year_work')}</th>
                  <th className="px-4 py-2.5">{t('ui.faculty_pages_AnalyticsPage.risk')}</th>
                  <th className="px-4 py-2.5 text-right rtl:text-left">{t('ui.faculty_pages_AnalyticsPage.action')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visibleRoster.map((s) => {
                  const key = `${s.studentId}-${s.courseCode}`;
                  const absPct = Math.round((s.absentSessions / s.totalSessions) * 100);
                  const yearWork = s.quizScore + s.midtermScore + s.labScore;
                  const risk = absPct > 25 || yearWork < 28 ? 'High' : absPct > 15 ? 'Medium' : 'Low';
                  const isNudged = nudgedIds.includes(key);

                  return (
                    <tr key={key} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3 font-semibold text-slate-900">{isAr ? s.nameAr : s.name}</td>
                      <td className="px-4 py-3 font-mono text-blue-700 font-bold">{s.courseCode}</td>
                      <td className="px-4 py-3 font-mono">{absPct}%</td>
                      <td className="px-4 py-3 font-mono">{yearWork} / 40</td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-0.5 rounded font-bold text-[11px] border ${risk === 'High'
                            ? 'bg-rose-50 text-rose-700 border-rose-200'
                            : risk === 'Medium'
                              ? 'bg-amber-50 text-amber-800 border-amber-200'
                              : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            }`}
                        >
                          {risk}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right rtl:text-left">
                        {isNudged ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Sent
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleNudge(key)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 rounded-lg font-semibold cursor-pointer"
                          >
                            <Send className="w-3 h-3" />
                            <span>{t('ui.faculty_pages_AnalyticsPage.nudge')}</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Grade Distribution Card */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-4">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-blue-600" />
              <h2 className="text-sm font-bold text-slate-900">
                {t('ui.faculty_pages_AnalyticsPage.cs301_projected_distribution')}
              </h2>
            </div>

            <div className="space-y-3 text-xs">
              {GRADE_DISTRIBUTION.map((row) => (
                <div key={row.grade} className="space-y-1">
                  <div className="flex justify-between font-semibold text-slate-700">
                    <span>{row.grade}</span>
                    <span className="font-mono text-slate-500">{row.count} students ({row.pct}%)</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full ${row.color}`} style={{ width: `${row.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Anonymized Student Post-Exam Feedback (synced from Student Post-Exam Feedback) */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-500" />
              <h2 className="text-sm font-bold text-slate-900">
                {t('ui.faculty_pages_AnalyticsPage.post_exam_feedback_title')} ({feedbackItems.length})
              </h2>
            </div>
          </div>

          {feedbackItems.length === 0 ? (
            <p className="text-xs text-slate-400">
              {t('ui.faculty_pages_AnalyticsPage.no_feedback_yet')}
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {feedbackItems.map((fb) => (
                <div
                  key={fb.id}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-blue-700">
                      {fb.courseCode} · {fb.phase}
                    </span>
                    <span className="text-[11px] text-slate-400">{fb.createdAt}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 text-[11px] font-semibold text-slate-700">
                    <span>
                      {t('ui.faculty_pages_AnalyticsPage.difficulty')}: {fb.difficulty}/5
                    </span>
                    <span>·</span>
                    <span>
                      {t('ui.faculty_pages_AnalyticsPage.strictness')}: {fb.doctorStrictness}/5
                    </span>
                    <span>·</span>
                    <span>
                      {t('ui.faculty_pages_AnalyticsPage.gpa_ease')}: {fb.gpaEase}/5
                    </span>
                  </div>
                  {fb.advice && <p className="text-slate-600">{fb.advice}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};


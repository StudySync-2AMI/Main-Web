import React, { useState } from 'react';
import { mockYearWorkGrades } from '../data/academicExtendedData';
import { YearWorkCourseGrade } from '../types/academicDetails';
import { useTranslation } from '../../shared/LanguageContext';
import { 
  Award, 
  HelpCircle, 
  AlertCircle, 
  CheckCircle2, 
  Printer, 
  FileCheck2, 
  Lock, 
  DollarSign 
} from 'lucide-react';

interface YearWorkGradesPageProps {
  embeddedCourseCode?: string;
}

export const YearWorkGradesPage: React.FC<YearWorkGradesPageProps> = ({
  embeddedCourseCode,
}) => {
  const { t, language } = useTranslation('sis');
  const [grades, setGrades] = useState<YearWorkCourseGrade[]>(mockYearWorkGrades);
  const [showGrievanceModal, setShowGrievanceModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(embeddedCourseCode || 'IS305');
  const [grievanceNotes, setGrievanceNotes] = useState(() =>
    t('ui.sis_pages_YearWorkGradesPage.default_grievance_notes')
  );

  const isAr = language === 'ar';

  const handleGrievanceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setGrades(
      grades.map((g) =>
        g.courseCode === selectedCourse
          ? { ...g, status: 'Under Review', hasActiveGrievance: true }
          : g
      )
    );
    alert(
      t('ui.sis_pages_YearWorkGradesPage.official_grievance_submitted_and')
    );
    setShowGrievanceModal(false);
  };

  const visibleGrades = embeddedCourseCode
    ? grades.filter((g) => g.courseCode === embeddedCourseCode)
    : grades;

  const totalPoints = visibleGrades.reduce((sum, g) => sum + g.totalYearWork, 0);
  const maxPossible = visibleGrades.length * 50;
  const overallPercent = maxPossible > 0 ? Math.round((totalPoints / maxPossible) * 100) : 0;

  return (
    <div className={embeddedCourseCode ? 'p-4 sm:p-5 space-y-4 bg-slate-50' : 'flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-slate-50'}>
      {/* Top Banner */}
      {embeddedCourseCode ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-blue-50 border border-blue-200 rounded-xl">
            <span className="text-base font-black text-blue-700">{overallPercent}%</span>
            <span className="text-[11px] text-blue-800 font-bold uppercase tracking-wider">
              {t('ui.sis_pages_YearWorkGradesPage.average_marks')}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setSelectedCourse(embeddedCourseCode);
                setShowGrievanceModal(true);
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" />
              <span>{t('ui.sis_pages_YearWorkGradesPage.file_grade_grievance')}</span>
            </button>

            <button
              onClick={() => window.print()}
              className="p-2 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 rounded-xl transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
              {t('ui.sis_pages_YearWorkGradesPage.continuous_assessment_year_work')}
            </span>
            <h2 className="text-xl md:text-2xl font-black text-slate-900 mt-2">
              {t('ui.sis_pages_YearWorkGradesPage.midterm_year_work_grades')}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              {t('ui.sis_pages_YearWorkGradesPage.detailed_assessment_marks_out_of')}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-center px-4 py-2 bg-blue-50 border border-blue-200 rounded-2xl">
              <span className="block text-xl font-black text-blue-700">{overallPercent}%</span>
              <span className="text-[10px] text-blue-800 font-bold uppercase tracking-wider">
                {t('ui.sis_pages_YearWorkGradesPage.average_marks')}
              </span>
            </div>

            <button
              onClick={() => setShowGrievanceModal(true)}
              className="flex items-center gap-1.5 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" />
              <span>{t('ui.sis_pages_YearWorkGradesPage.file_grade_grievance')}</span>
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

      {/* Grades Table */}
      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xs">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-bold text-xs uppercase tracking-wider text-slate-700">
            {t('ui.sis_pages_YearWorkGradesPage.fall_2026_control_committee_cert')}
          </h3>
          <span className="text-xs font-semibold text-slate-500">
            {t('ui.sis_pages_YearWorkGradesPage.5_enrolled_courses')}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left rtl:text-right text-xs">
            <thead className="bg-slate-100/70 text-[11px] font-bold text-slate-600 uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="px-5 py-3">{t('ui.sis_pages_YearWorkGradesPage.course')}</th>
                <th className="px-4 py-3">{t('ui.sis_pages_YearWorkGradesPage.midterm_20')}</th>
                <th className="px-4 py-3">{t('ui.sis_pages_YearWorkGradesPage.lab_10')}</th>
                <th className="px-4 py-3">{t('ui.sis_pages_YearWorkGradesPage.quizzes_10')}</th>
                <th className="px-4 py-3">{t('ui.sis_pages_YearWorkGradesPage.attend_10')}</th>
                <th className="px-5 py-3">{t('ui.sis_pages_YearWorkGradesPage.total_50')}</th>
                <th className="px-4 py-3">{t('ui.sis_pages_YearWorkGradesPage.status_appeal')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {visibleGrades.map((g) => (
                <tr key={g.courseCode} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-blue-700 font-mono">{g.courseCode}</span>
                      <span className="font-semibold text-slate-800">{g.courseName}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 font-mono font-bold">{g.midtermMark}</td>
                  <td className="px-4 py-3.5 font-mono">{g.practicalMark}</td>
                  <td className="px-4 py-3.5 font-mono">{g.quizzesMark}</td>
                  <td className="px-4 py-3.5 font-mono">{g.attendanceMark}</td>
                  <td className="px-5 py-3.5">
                    <span className="font-black text-sm text-blue-800 font-mono">
                      {g.totalYearWork}
                    </span>
                    <span className="text-[10px] text-slate-400"> / 50</span>
                  </td>
                  <td className="px-4 py-3.5">
                    {g.hasActiveGrievance ? (
                      <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-amber-300">
                        {t('ui.sis_pages_YearWorkGradesPage.grievance_under_review')}
                      </span>
                    ) : (
                      <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                        {t('ui.sis_pages_YearWorkGradesPage.published')}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Submit Grievance Modal */}
      {showGrievanceModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-base">
                {t('ui.sis_pages_YearWorkGradesPage.file_official_grade_grievance')}
              </h3>
              <button
                onClick={() => setShowGrievanceModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleGrievanceSubmit} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {t('ui.sis_pages_YearWorkGradesPage.select_course_to_appeal')}
                </label>
                <select
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold focus:outline-none focus:border-blue-600"
                >
                  {visibleGrades.map((g) => (
                    <option key={g.courseCode} value={g.courseCode}>
                      {g.courseCode} - {g.courseName} ({t('ui.sis_pages_YearWorkGradesPage.recorded_score', { score: g.totalYearWork })})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {t('ui.sis_pages_YearWorkGradesPage.reason_for_appeal')}
                </label>
                <textarea
                  rows={3}
                  value={grievanceNotes}
                  onChange={(e) => setGrievanceNotes(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                />
              </div>

              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-[11px] text-amber-900 leading-relaxed">
                {t('ui.sis_pages_YearWorkGradesPage.grievance_fee_is_100_egp_per_cou')}
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowGrievanceModal(false)}
                  className="px-4 py-2 font-medium text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
                >
                  {t('common.cancel')}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 font-bold bg-amber-600 hover:bg-amber-700 text-white rounded-xl shadow-sm cursor-pointer"
                >
                  {t('ui.sis_pages_YearWorkGradesPage.confirm_appeal_100_egp')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};


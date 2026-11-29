import React, { useState } from 'react';
import { mockYearWorkGrades } from '../data/academicExtendedData';
import { YearWorkCourseGrade } from '../types/academicDetails';
import { useTranslation } from '../context/LanguageContext';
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

export const YearWorkGradesPage: React.FC = () => {
  const { t, language } = useTranslation();
  const [grades, setGrades] = useState<YearWorkCourseGrade[]>(mockYearWorkGrades);
  const [showGrievanceModal, setShowGrievanceModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState('IS305');
  const [grievanceNotes, setGrievanceNotes] = useState('أرغب في إعادة رصد درجات الميدترم والكويز العملي');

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
      isAr
        ? 'تم تقديم طلب التظلم الرسمي وسداد رسوم إعادة الرصد (100 ج.م). سيتم إخطارك بنتيجة مراجعة الكنترول خلال 3 أيام.'
        : 'Official grievance submitted and 100 EGP fee logged. The exam control committee will review your paper.'
    );
    setShowGrievanceModal(false);
  };

  const totalPoints = grades.reduce((sum, g) => sum + g.totalYearWork, 0);
  const maxPossible = grades.length * 50;
  const overallPercent = Math.round((totalPoints / maxPossible) * 100);

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-slate-50">
      {/* Top Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
            {isAr ? 'نتائج أعمال السنة والتقييم المستمر' : 'Continuous Assessment & Year-Work'}
          </span>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 mt-2">
            {isAr ? 'كشف درجات الميدترم وأعمال السنة والتظلمات' : 'Midterm & Year-Work Grades'}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {isAr
              ? 'مجموع درجات أعمال السنة لكل مقرر من 50 درجة (ميدترم 20 + عملي 10 + كويزات 10 + حضور ومشاركة 10).'
              : 'Detailed assessment marks out of 50 (Midterm 20, Practical 10, Quizzes 10, Attendance 10).'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-center px-4 py-2 bg-blue-50 border border-blue-200 rounded-2xl">
            <span className="block text-xl font-black text-blue-700">{overallPercent}%</span>
            <span className="text-[10px] text-blue-800 font-bold uppercase tracking-wider">
              {isAr ? 'متوسط أعمال السنة' : 'Average Marks'}
            </span>
          </div>

          <button
            onClick={() => setShowGrievanceModal(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
          >
            <HelpCircle className="w-4 h-4" />
            <span>{isAr ? 'تقديم طلب تظلم (100 ج.م)' : 'File Grade Grievance'}</span>
          </button>

          <button
            onClick={() => window.print()}
            className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Grades Table */}
      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xs">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-bold text-xs uppercase tracking-wider text-slate-700">
            {isAr ? 'فصل خريف 2026 - كشف الدرجات المعتمد من الكنترول' : 'Fall 2026 - Control Committee Certified Marks'}
          </h3>
          <span className="text-xs font-semibold text-slate-500">
            {isAr ? '5 مقررات مسجلة' : '5 Enrolled Courses'}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left rtl:text-right text-xs">
            <thead className="bg-slate-100/70 text-[11px] font-bold text-slate-600 uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="px-5 py-3">{isAr ? 'المقرر' : 'Course'}</th>
                <th className="px-4 py-3">{isAr ? 'الميدترم (20)' : 'Midterm (20)'}</th>
                <th className="px-4 py-3">{isAr ? 'العملي (10)' : 'Lab (10)'}</th>
                <th className="px-4 py-3">{isAr ? 'كويزات (10)' : 'Quizzes (10)'}</th>
                <th className="px-4 py-3">{isAr ? 'حضور (10)' : 'Attend (10)'}</th>
                <th className="px-5 py-3">{isAr ? 'المجموع (/50)' : 'Total (/50)'}</th>
                <th className="px-4 py-3">{isAr ? 'الحالة والتظلم' : 'Status / Appeal'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              {grades.map((g) => (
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
                        {isAr ? 'قيد إعادة الرصد بالكنترول' : 'Grievance Under Review'}
                      </span>
                    ) : (
                      <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                        {isAr ? 'معتمد رسمياً' : 'Published'}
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
                {isAr ? 'تقديم طلب تظلم أكاديمي رسمي' : 'File Official Grade Grievance'}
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
                  {isAr ? 'المقرر المراد التظلم بشأنه:' : 'Select Course to Appeal:'}
                </label>
                <select
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold focus:outline-none focus:border-blue-600"
                >
                  {grades.map((g) => (
                    <option key={g.courseCode} value={g.courseCode}>
                      {g.courseCode} - {g.courseName} (رصد: {g.totalYearWork}/50)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {isAr ? 'أسباب وملاحظات التظلم:' : 'Reason for Appeal:'}
                </label>
                <textarea
                  rows={3}
                  value={grievanceNotes}
                  onChange={(e) => setGrievanceNotes(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                />
              </div>

              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-[11px] text-amber-900 leading-relaxed">
                {isAr
                  ? 'وفقاً لقرارات مجلس الكلية: رسم التظلم المقرر 100 ج.م للمادة الواحدة، وتُسترد الرسوم كاملة في حال ثبوت وجود خطأ في رصد الدرجات أو جمعها.'
                  : 'Grievance fee is 100 EGP per course, fully refunded if an arithmetic or recording error is confirmed.'}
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
                  {isAr ? 'سداد وتأكيد التظلم (100 ج.م)' : 'Confirm Appeal (100 EGP)'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};


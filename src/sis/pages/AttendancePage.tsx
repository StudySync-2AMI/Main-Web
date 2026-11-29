import React, { useState } from 'react';
import { mockAttendanceRecords } from '../data/academicExtendedData';
import { CourseAttendance } from '../types/academicDetails';
import { useTranslation } from '../context/LanguageContext';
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
  const { t, language } = useTranslation();
  const [records, setRecords] = useState<CourseAttendance[]>(mockAttendanceRecords);
  const [showExcuseModal, setShowExcuseModal] = useState(false);
  const [excuseCourse, setExcuseCourse] = useState('IS305');
  const [excuseReason, setExcuseReason] = useState('عذر مرضي معتمد من الإدارة الطبية بالجامعة');

  const isAr = language === 'ar';

  const handleExcuseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(
      isAr
        ? 'تم تقديم العذر الطبي بنجاح لشؤون الطلاب ولجنة الأعذار والغياب. سيتم مراجعة القيد خلال 48 ساعة.'
        : 'Medical excuse submitted successfully to Student Affairs committee.'
    );
    setShowExcuseModal(false);
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-slate-50">
      {/* Top Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
            {isAr ? 'نظام تتبع الحضور والغياب الرسمي' : 'Official Attendance & Absence System'}
          </span>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 mt-2">
            {isAr ? 'متابعة نسب الغياب وقرارات الحرمان' : 'Course Attendance & Absence Tracker'}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {isAr
              ? 'تجاوز نسبة 25% من إجمالي المحاضرات والسكاشن يستوجب صدور قرار حرمان من دخول الامتحان النهائي وفقاً للائحة.'
              : 'Absence exceeding 25% results in official exam debarment according to university regulations.'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowExcuseModal(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
          >
            <FilePlus className="w-4 h-4" />
            <span>{isAr ? 'تقديم عذر رسمي / طبي' : 'Submit Official Excuse'}</span>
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
            {isAr ? 'قواعد ونسب الإنذار والحرمان في لائحة الساعات المعتمدة:' : 'Attendance Regulations & Warning Tiers:'}
          </span>
          <p className="text-[11px] text-amber-800 leading-relaxed">
            {isAr
              ? '• حتى 15% غياب: نطاق آمن (Safe) • من 15% إلى 20%: إنذار أول (Warning 1) • من 20% إلى 25%: إنذار ثانٍ أخير (Warning 2) • أكثر من 25%: حرمان رسمي من دخول الامتحان النهائي (Debarred/Denied).'
              : '• Up to 15%: Safe • 15% to 20%: First Warning • 20% to 25%: Final Warning • Over 25%: Barred from Final Exam.'}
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
                    ? (isAr ? '⚠️ إنذار حرمان (>25%)' : 'Denied / Barred')
                    : isWarning
                    ? (isAr ? 'إنذار غياب أول' : 'Warning Active')
                    : (isAr ? 'منتظم وآمن' : 'Safe Standing')}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold text-slate-600">
                  <span>{isAr ? 'نسبة الغياب المسجلة:' : 'Absence Rate:'}</span>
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
                  <span className="block text-[10px] text-slate-400 font-bold">{isAr ? 'المحاضرات' : 'Lectures'}</span>
                  <span className="font-bold text-slate-800">{rec.totalLectures}</span>
                </div>
                <div className="bg-emerald-50/50 p-2 rounded-xl border border-emerald-200">
                  <span className="block text-[10px] text-emerald-700 font-bold">{isAr ? 'حضور' : 'Attended'}</span>
                  <span className="font-bold text-emerald-800">{rec.attendedLectures}</span>
                </div>
                <div className={`p-2 rounded-xl border ${isDanger ? 'bg-rose-50 border-rose-200' : 'bg-slate-50 border-slate-200'}`}>
                  <span className="block text-[10px] text-slate-400 font-bold">{isAr ? 'غياب' : 'Missed'}</span>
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
                {isAr ? 'تقديم عذر طبي / قهري رسمي' : 'Submit Official Excuse'}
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
                  {isAr ? 'المقرر المطلوب تبرير غيابه:' : 'Select Course:'}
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
                  {isAr ? 'نوع وتفاصيل العذر:' : 'Excuse Reason:'}
                </label>
                <textarea
                  rows={3}
                  value={excuseReason}
                  onChange={(e) => setExcuseReason(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                />
              </div>

              <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-[11px] text-blue-900 leading-relaxed">
                {isAr
                  ? 'يجب إرفاق التقرير الطبي المعتمد من الإدارة الطبية بالجامعة لمقر شؤون الطلاب خلال 7 أيام من تاريخ الغياب.'
                  : 'Official medical certificates must be certified by the University Medical Administration within 7 days.'}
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
                  {isAr ? 'إرسال طلب العذر' : 'Submit Excuse'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};


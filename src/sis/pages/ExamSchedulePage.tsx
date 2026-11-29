import React from 'react';
import { mockFinalExamSchedule } from '../data/academicExtendedData';
import { mockStudentProfile } from '../data/sisData';
import { useTranslation } from '../context/LanguageContext';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Printer, 
  AlertTriangle, 
  ShieldCheck, 
  User, 
  Building2 
} from 'lucide-react';

export const ExamSchedulePage: React.FC = () => {
  const { t, language } = useTranslation();
  const isAr = language === 'ar';
  const exams = mockFinalExamSchedule;

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-slate-50">
      {/* Top Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
            {isAr ? 'الجدول الرسمي للامتحانات النهائية' : 'Official Examination Schedule'}
          </span>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 mt-2">
            {isAr ? 'جدول الامتحانات وأماكن اللجان وأرقام الجلوس' : 'Exam Schedule & Seating Allocation'}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {isAr
              ? 'امتحانات الفصل الدراسي الأول - دور يناير 2027 المعتمدة من مجلس الكلية وشؤون التعليم والطلاب.'
              : 'Fall Semester Final Examinations - January 2027 officially approved by Faculty Board.'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-center px-4 py-2 bg-blue-50 border border-blue-200 rounded-2xl">
            <span className="block text-xl font-black font-mono text-blue-800">{mockStudentProfile.seatNumber}</span>
            <span className="text-[10px] text-blue-800 font-bold uppercase tracking-wider">
              {isAr ? 'رقم جلوسك' : 'Your Seat No.'}
            </span>
          </div>

          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>{isAr ? 'طباعة استمارة الجلوس' : 'Print Exam Slip'}</span>
          </button>
        </div>
      </div>

      {/* Exam Rules & Caution Notice */}
      <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 text-xs text-rose-900 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-bold block">
            {isAr ? 'تعليمات وقواعد الامتحانات الرسمية (مشددة):' : 'Official Examination Code of Conduct:'}
          </span>
          <p className="text-[11px] text-rose-800 leading-relaxed">
            {isAr
              ? '• يُمنع منعاً باتاً اصطحاب الهواتف المحمولة أو الساعات الذكية داخل قاعة الامتحان حتى لو كانت مغلقة (يُعتبر شروعاً في الغش). • لن يُسمح بدخول الامتحان بدون إبراز كارنيه الكلية الرقمي المعتمد أو بطاقة الرقم القومي. • الحضور قبل الموعد بـ 15 دقيقة على الأقل.'
              : '• Mobile phones and smart watches are strictly prohibited inside exam halls. • No entry without official University ID Card or National ID. • Arrive at least 15 minutes before exam start.'}
          </p>
        </div>
      </div>

      {/* Schedule Table / Cards */}
      <div className="space-y-3">
        {exams.map((exam, idx) => (
          <div
            key={idx}
            className="bg-white border border-slate-200 hover:border-blue-400 rounded-2xl p-5 shadow-xs transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200 font-mono">
                  {exam.courseCode}
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  {isAr ? 'أستاذ المقرر:' : 'Instructor:'} {exam.invigilatorDoctor}
                </span>
              </div>

              <h4 className="text-sm font-bold text-slate-900">{exam.courseName}</h4>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 pt-1">
                <div className="flex items-center gap-1 font-semibold text-blue-800">
                  <Calendar className="w-3.5 h-3.5 text-blue-600" />
                  <span>{exam.examDate}</span>
                </div>
                <div className="flex items-center gap-1 font-semibold text-slate-700">
                  <Clock className="w-3.5 h-3.5 text-blue-600" />
                  <span>{exam.examTime}</span>
                </div>
              </div>
            </div>

            {/* Hall & Seat Details */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs space-y-1 md:text-right rtl:md:text-left shrink-0 min-w-[220px]">
              <div className="flex items-center gap-1 font-bold text-slate-800">
                <Building2 className="w-3.5 h-3.5 text-slate-500" />
                <span>{exam.hall}</span>
              </div>
              <p className="text-[11px] text-slate-500">{exam.floor}</p>
              <div className="pt-1 border-t border-slate-200 flex items-center justify-between text-[11px]">
                <span className="text-slate-500">{isAr ? 'مكان الجلوس:' : 'Row / Seat:'}</span>
                <span className="font-bold text-blue-800">{exam.row}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};


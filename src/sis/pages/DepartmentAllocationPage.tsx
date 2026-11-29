import React, { useState } from 'react';
import { mockDepartmentChoices } from '../data/academicExtendedData';
import { DepartmentChoice } from '../types/academicDetails';
import { mockStudentProfile } from '../data/sisData';
import { useTranslation } from '../context/LanguageContext';
import { 
  Building2, 
  CheckCircle2, 
  ArrowUpDown, 
  Save, 
  AlertCircle, 
  Sparkles, 
  Info,
  ChevronUp,
  ChevronDown
} from 'lucide-react';

export const DepartmentAllocationPage: React.FC = () => {
  const { t, language } = useTranslation();
  const isAr = language === 'ar';
  const [departments, setDepartments] = useState<DepartmentChoice[]>(mockDepartmentChoices);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const moveUp = (idx: number) => {
    if (idx === 0) return;
    const updated = [...departments];
    const temp = updated[idx - 1];
    updated[idx - 1] = updated[idx];
    updated[idx] = temp;
    setDepartments(updated);
  };

  const moveDown = (idx: number) => {
    if (idx === departments.length - 1) return;
    const updated = [...departments];
    const temp = updated[idx + 1];
    updated[idx + 1] = updated[idx];
    updated[idx] = temp;
    setDepartments(updated);
  };

  const handleSavePreferences = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    alert(
      isAr
        ? 'تم حفظ وتسجيل رغبات التنسيق الداخلي للأقسام رسمياً في شؤون الطلاب!'
        : 'Department allocation preferences submitted successfully!'
    );
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-slate-50">
      {/* Top Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
            {isAr ? 'التنسيق الداخلي وتحديد التخصص' : 'Department & Major Allocation'}
          </span>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 mt-2">
            {isAr ? 'تسجيل وترتيب رغبات الأقسام العلمية' : 'Department Preferences Ranking'}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {isAr
              ? 'ترتيب رغبات التخصص للأقسام الأكاديمية (علوم الحاسب، الذكاء الاصطناعي، نظم المعلومات، هندسة البرمجيات).'
              : 'Rank your department choices according to your career interest and GPA eligibility.'}
          </p>
        </div>

        <div className="text-right px-4 py-2 bg-blue-50 border border-blue-200 rounded-2xl">
          <span className="text-slate-500 block text-[10px] uppercase font-bold">{isAr ? 'معدلك الحالي المؤهل' : 'Your GPA'}</span>
          <span className="text-xl font-black font-mono text-blue-800">{mockStudentProfile.cumulativeGpa.toFixed(2)}</span>
          <span className="text-[10px] text-emerald-700 font-bold block">
            {isAr ? 'مؤهل لجميع الأقسام ✓' : 'Eligible for all departments ✓'}
          </span>
        </div>
      </div>

      {isSubmitted && (
        <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-2xl flex items-center justify-between text-xs text-emerald-900">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span className="font-bold">
              {isAr
                ? 'تم اعتماد استمارة رغبات التنسيق الداخلي بنجاح. سيتم إعلان نتيجة التوزيع مع بداية الفصل القادم.'
                : 'Department allocation preferences officially locked and submitted.'}
            </span>
          </div>
          <button
            onClick={() => setIsSubmitted(false)}
            className="font-bold underline text-emerald-800 cursor-pointer"
          >
            {isAr ? 'تعديل الترتيب' : 'Edit Order'}
          </button>
        </div>
      )}

      {/* Reorderable Ranking List */}
      <form onSubmit={handleSavePreferences} className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-xs uppercase tracking-wider text-slate-700">
            {isAr ? 'رتب رغباتك من الأولوية الأولى إلى الأخيرة:' : 'Rank Preferences in Order of Priority:'}
          </h3>
          <span className="text-xs text-slate-400">
            {isAr ? 'استخدم أزرار الأسهم لتغيير الترتيب' : 'Use arrow buttons to adjust priority'}
          </span>
        </div>

        <div className="space-y-3">
          {departments.map((dept, idx) => {
            const isEligible = mockStudentProfile.cumulativeGpa >= dept.minGpa;

            return (
              <div
                key={dept.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-800 font-black text-lg flex items-center justify-center shrink-0">
                    {idx + 1}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-sm text-slate-900">
                        {isAr ? dept.nameAr : dept.name}
                      </h4>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                        {isAr ? `الحد الأدنى: ${dept.minGpa.toFixed(1)}` : `Min GPA: ${dept.minGpa.toFixed(1)}`}
                      </span>
                      {isEligible && (
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                          {isAr ? 'مستوفٍ للشروط ✓' : 'Eligible ✓'}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      {isAr ? dept.descriptionAr : dept.description}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {isAr ? `السعة المقررة: ${dept.seatsCapacity} مقعد` : `Capacity: ${dept.seatsCapacity} seats`}
                    </p>
                  </div>
                </div>

                {/* Move buttons */}
                <div className="flex flex-col gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => moveUp(idx)}
                    disabled={idx === 0}
                    className="p-1.5 bg-slate-100 hover:bg-slate-200 disabled:opacity-30 rounded-lg text-slate-700 transition-colors cursor-pointer"
                    title="Move Up"
                  >
                    <ChevronUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveDown(idx)}
                    disabled={idx === departments.length - 1}
                    className="p-1.5 bg-slate-100 hover:bg-slate-200 disabled:opacity-30 rounded-lg text-slate-700 transition-colors cursor-pointer"
                    title="Move Down"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-3 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold shadow-md transition-all cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{isAr ? 'حفظ وتأكيد ترتيب الرغبات' : 'Save & Submit Ranking'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

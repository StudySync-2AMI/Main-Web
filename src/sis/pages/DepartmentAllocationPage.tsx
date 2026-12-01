import React, { useState } from 'react';
import { mockDepartmentChoices } from '../data/academicExtendedData';
import { DepartmentChoice } from '../types/academicDetails';
import { mockStudentProfile } from '../data/sisData';
import { useTranslation } from '../../shared/LanguageContext';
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
  const { t, language } = useTranslation('sis');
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
      t('ui.sis_pages_DepartmentAllocationPage.department_allocation_preference')
    );
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-slate-50">
      {/* Top Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
            {t('ui.sis_pages_DepartmentAllocationPage.department_major_allocation')}
          </span>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 mt-2">
            {t('ui.sis_pages_DepartmentAllocationPage.department_preferences_ranking')}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {t('ui.sis_pages_DepartmentAllocationPage.rank_your_department_choices_acc')}
          </p>
        </div>

        <div className="text-right px-4 py-2 bg-blue-50 border border-blue-200 rounded-2xl">
          <span className="text-slate-500 block text-[10px] uppercase font-bold">{t('ui.sis_pages_DepartmentAllocationPage.your_gpa')}</span>
          <span className="text-xl font-black font-mono text-blue-800">{mockStudentProfile.cumulativeGpa.toFixed(2)}</span>
          <span className="text-[10px] text-emerald-700 font-bold block">
            {t('ui.sis_pages_DepartmentAllocationPage.eligible_for_all_departments')}
          </span>
        </div>
      </div>

      {isSubmitted && (
        <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-2xl flex items-center justify-between text-xs text-emerald-900">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span className="font-bold">
              {t('ui.sis_pages_DepartmentAllocationPage.department_allocation_preference_2')}
            </span>
          </div>
          <button
            onClick={() => setIsSubmitted(false)}
            className="font-bold underline text-emerald-800 cursor-pointer"
          >
            {t('ui.sis_pages_DepartmentAllocationPage.edit_order')}
          </button>
        </div>
      )}

      {/* Reorderable Ranking List */}
      <form onSubmit={handleSavePreferences} className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-xs uppercase tracking-wider text-slate-700">
            {t('ui.sis_pages_DepartmentAllocationPage.rank_preferences_in_order_of_pri')}
          </h3>
          <span className="text-xs text-slate-400">
            {t('ui.sis_pages_DepartmentAllocationPage.use_arrow_buttons_to_adjust_prio')}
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
                        {t('ui.sis_pages_DepartmentAllocationPage.min_gpa', { v0: dept.minGpa.toFixed(1) })}
                      </span>
                      {isEligible && (
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                          {t('ui.sis_pages_DepartmentAllocationPage.eligible')}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      {isAr ? dept.descriptionAr : dept.description}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {t('ui.sis_pages_DepartmentAllocationPage.capacity_seats', { v0: dept.seatsCapacity })}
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
            <span>{t('ui.sis_pages_DepartmentAllocationPage.save_submit_ranking')}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

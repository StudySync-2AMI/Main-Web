import React from 'react';
import { Course } from '../../types/course';
import { 
  ShoppingBag, 
  Trash2, 
  AlertCircle, 
  CheckCircle2, 
  CreditCard, 
  ArrowRight,
  ShieldAlert,
  Sparkles
} from 'lucide-react';
import { mockStudentProfile } from '../../data/sisData';

interface RegistrationCartProps {
  selectedCourses: Course[];
  onRemoveCourse: (code: string) => void;
  onProceedToPayment: () => void;
  hasConflicts: boolean;
}

export const RegistrationCart: React.FC<RegistrationCartProps> = ({
  selectedCourses,
  onRemoveCourse,
  onProceedToPayment,
  hasConflicts,
}) => {
  const totalCredits = selectedCourses.reduce((sum, c) => sum + c.credits, 0);
  const minCredits = mockStudentProfile.minRequiredHoursThisSemester;
  const maxCredits = mockStudentProfile.maxAllowedHoursThisSemester;

  const isBelowMin = totalCredits < minCredits && totalCredits > 0;
  const isAboveMax = totalCredits > maxCredits;
  const isValid = totalCredits >= minCredits && totalCredits <= maxCredits && !hasConflicts;

  // Estimated tuition calculation
  const creditCost = 650; // 650 EGP per credit hour
  const labAndServiceFees = 1250;
  const estimatedTuition = totalCredits * creditCost + (totalCredits > 0 ? labAndServiceFees : 0);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-slate-900">Registration Cart</h3>
            <p className="text-[11px] text-slate-500">
              {selectedCourses.length} courses selected
            </p>
          </div>
        </div>

        <span className="text-xs font-black text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200">
          {totalCredits} / {maxCredits} Hours
        </span>
      </div>

      {/* Credit Hours Gauge */}
      <div className="py-4 space-y-1.5 border-b border-slate-100">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-500">Credit Hour Limits:</span>
          <span className="font-semibold text-slate-700">
            Min: {minCredits} hrs • Max: {maxCredits} hrs
          </span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
          <div
            className={`h-full transition-all duration-300 rounded-full ${
              isAboveMax
                ? 'bg-rose-500'
                : totalCredits >= minCredits
                ? 'bg-emerald-500'
                : 'bg-amber-400'
            }`}
            style={{ width: `${Math.min((totalCredits / maxCredits) * 100, 100)}%` }}
          />
        </div>

        {/* Validation messages */}
        {isBelowMin && (
          <p className="text-[11px] text-amber-700 flex items-center gap-1 font-medium pt-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            Add {minCredits - totalCredits} more credit hours to reach minimum requirement.
          </p>
        )}
        {isAboveMax && (
          <p className="text-[11px] text-rose-700 flex items-center gap-1 font-medium pt-1">
            <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
            Exceeds maximum load limit of {maxCredits} hours for your GPA!
          </p>
        )}
        {hasConflicts && (
          <p className="text-[11px] text-rose-700 flex items-center gap-1 font-medium pt-1">
            <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
            Schedule overlap detected between selected courses!
          </p>
        )}
      </div>

      {/* Selected Courses List */}
      <div className="flex-1 overflow-y-auto py-3 space-y-2">
        {selectedCourses.length === 0 ? (
          <div className="text-center py-8 text-slate-400">
            <ShoppingBag className="w-8 h-8 mx-auto text-slate-300 mb-2" />
            <p className="text-xs font-medium">Cart is currently empty</p>
            <p className="text-[11px]">Select available courses from the catalog on the left.</p>
          </div>
        ) : (
          selectedCourses.map((c) => (
            <div
              key={c.code}
              className="flex items-center justify-between p-2.5 bg-slate-50 border border-slate-200 rounded-xl hover:border-blue-300 transition-colors"
            >
              <div className="min-w-0 pr-2">
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-bold text-blue-700">{c.code}</span>
                  <span className="text-[10px] text-slate-500 font-semibold">
                    ({c.credits} hrs)
                  </span>
                </div>
                <p className="text-xs font-semibold text-slate-800 truncate">{c.title}</p>
              </div>

              <button
                onClick={() => onRemoveCourse(c.code)}
                className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                title="Remove course"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Tuition Fee Breakdown */}
      {totalCredits > 0 && (
        <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs">
          <div className="flex justify-between text-slate-500">
            <span>Tuition ({totalCredits} hrs × 650 EGP):</span>
            <span className="font-semibold text-slate-700">
              {(totalCredits * creditCost).toLocaleString()} EGP
            </span>
          </div>
          <div className="flex justify-between text-slate-500">
            <span>Lab & Student Union Fees:</span>
            <span className="font-semibold text-slate-700">
              {labAndServiceFees.toLocaleString()} EGP
            </span>
          </div>
          <div className="flex justify-between text-sm font-bold text-slate-900 pt-1 border-t border-slate-100">
            <span>Estimated Dues:</span>
            <span className="text-blue-700">{estimatedTuition.toLocaleString()} EGP</span>
          </div>
        </div>
      )}

      {/* Submit Action */}
      <div className="pt-4">
        <button
          onClick={onProceedToPayment}
          disabled={!isValid || selectedCourses.length === 0}
          className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
        >
          <CreditCard className="w-4 h-4" />
          <span>Confirm & Pay via Gateway</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};


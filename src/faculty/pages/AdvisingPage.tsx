import React, { useState } from 'react';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import { mockAdvisingRequests } from '../data/facultyData';
import { AdvisingRequest } from '../types/faculty';
import { useTranslation } from '../context/LanguageContext';

export const AdvisingPage: React.FC = () => {
  const { language } = useTranslation();
  const isAr = language === 'ar';

  const [requests, setRequests] = useState<AdvisingRequest[]>(mockAdvisingRequests);

  const updateStatus = (id: string, status: 'approved' | 'flagged') => {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-slate-50">
      <div className="max-w-5xl mx-auto space-y-5">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">
            {isAr ? 'الإرشاد الأكاديمي واعتماد التسجيل' : 'Academic Advising & Registration Approvals'}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {isAr
              ? 'مراجعة طلبات تسجيل الطلاب مقارنة بالحد الأقصى للساعات المعتمدة والمعدل التراكمي'
              : 'Review Spring 2027 student registration loads against university GPA bylaws'}
          </p>
        </div>

        <div className="space-y-4">
          {requests.map((req) => {
            const isOverload = req.requestedCredits > req.maxAllowedCredits;
            return (
              <div
                key={req.id}
                className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm font-bold text-slate-900">
                        {isAr ? req.studentNameAr : req.studentName}
                      </h3>
                      <span className="text-xs font-mono text-slate-400">#{req.studentId}</span>
                      <span className="text-xs font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                        GPA {req.gpa.toFixed(2)}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Requested: <strong>{req.requestedCredits} hrs</strong> (Max allowed: {req.maxAllowedCredits} hrs)
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {req.status === 'approved' ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-lg">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{isAr ? 'معتمد' : 'Approved'}</span>
                      </span>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => updateStatus(req.id, 'approved')}
                          className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
                        >
                          {isAr ? 'اعتماد التسجيل' : 'Approve Load'}
                        </button>
                        <button
                          type="button"
                          onClick={() => updateStatus(req.id, 'flagged')}
                          className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 rounded-lg text-xs font-semibold cursor-pointer"
                        >
                          {isAr ? 'ملاحظة للمراجعة' : 'Flag Overload'}
                        </button>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {req.requestedCourses.map((code) => (
                    <span
                      key={code}
                      className="text-[11px] font-mono font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200"
                    >
                      {code}
                    </span>
                  ))}
                </div>

                <div
                  className={`text-xs p-2.5 rounded-lg border flex items-center gap-2 ${
                    isOverload
                      ? 'bg-rose-50 border-rose-200 text-rose-800'
                      : 'bg-slate-50 border-slate-200 text-slate-600'
                  }`}
                >
                  {isOverload && <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />}
                  <span>{req.note}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};


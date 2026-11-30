import React, { useState } from 'react';
import { CheckCircle2, AlertTriangle, Megaphone, Compass, Plus, Check, X } from 'lucide-react';
import { mockAdvisingRequests } from '../data/facultyData';
import { AdvisingRequest } from '../types/faculty';
import { useTranslation } from '../context/LanguageContext';

export const AdvisingPage: React.FC = () => {
  const { language } = useTranslation();
  const isAr = language === 'ar';

  const [requests, setRequests] = useState<AdvisingRequest[]>(mockAdvisingRequests);
  const [showShareOpp, setShowShareOpp] = useState(false);
  const [oppTitle, setOppTitle] = useState('');
  const [oppCategory, setOppCategory] = useState('Internship / Career Fair');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const updateStatus = (id: string, status: 'approved' | 'flagged') => {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  const handlePublishOpp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!oppTitle.trim()) return;
    showToast(
      isAr
        ? `تم نشر "${oppTitle.trim()}" في صفحة المسار والفرص للطلاب`
        : `Shared "${oppTitle.trim()}" to Student Career & Opportunities feed`
    );
    setOppTitle('');
    setShowShareOpp(false);
  };

  const trackLabelByStudent = (id: string) => {
    if (id === '202401842') return 'AI & Applied Data Science';
    if (id === '202401915') return 'Product & Business Analytics';
    return 'Research & Graduate Studies';
  };

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-[#f8fafc]">
      <div className="max-w-5xl mx-auto space-y-5">
        {toastMsg && (
          <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-lg text-xs font-semibold flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{toastMsg}</span>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {isAr ? 'الإرشاد الأكاديمي وتوصيات المسار' : 'Academic Advising & Career Guidance'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {isAr
                ? 'مراجعة أعباء التسجيل، متابعة المسار المهني للطلاب، ومشاركة الفرص والمنح الموصى بها.'
                : 'Approve registration loads against bylaws, review student career tracks, and share opportunities.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowShareOpp((v) => !v)}
            className="inline-flex items-center gap-1.5 h-10 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>{isAr ? 'مشاركة فرصة للطلاب' : 'Share Opportunity'}</span>
          </button>
        </div>

        {showShareOpp && (
          <form
            onSubmit={handlePublishOpp}
            className="bg-white border border-blue-200 rounded-2xl p-4 sm:p-5 shadow-sm space-y-3 text-xs"
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 flex items-center gap-1.5">
                <Megaphone className="w-4 h-4 text-blue-600" />
                {isAr ? 'نشر فرصة أو منحة في تغذية الطلاب' : 'Post Opportunity to Student Career Feed'}
              </span>
              <button
                type="button"
                onClick={() => setShowShareOpp(false)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <input
                type="text"
                required
                value={oppTitle}
                onChange={(e) => setOppTitle(e.target.value)}
                placeholder={
                  isAr
                    ? 'عنوان الفرصة (تدريب، منحة، ملتقى توظيف...)'
                    : 'Opportunity title (internship, research grant, career fair...)'
                }
                className="sm:col-span-2 h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500"
              />
              <select
                value={oppCategory}
                onChange={(e) => setOppCategory(e.target.value)}
                className="h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
              >
                <option>Internship / Career Fair</option>
                <option>Scholarship / Exchange</option>
                <option>Research Assistantship</option>
              </select>
            </div>
            <button
              type="submit"
              className="h-9 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold cursor-pointer"
            >
              {isAr ? 'نشر للطلاب' : 'Publish to Career Feed'}
            </button>
          </form>
        )}

        <div className="space-y-4">
          {requests.map((req) => {
            const isOverload = req.requestedCredits > req.maxAllowedCredits;
            return (
              <div
                key={req.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-3"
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
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-full">
                        <Compass className="w-3 h-3" />
                        {trackLabelByStudent(req.studentId)}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      Requested: <strong>{req.requestedCredits} hrs</strong> (Max allowed:{' '}
                      {req.maxAllowedCredits} hrs)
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

import React, { useState } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  Megaphone,
  Plus,
  Check,
  X,
  ExternalLink,
  Trash2,
} from 'lucide-react';
import { mockAdvisingRequests } from '../data/facultyData';
import { AdvisingRequest } from '../types/faculty';
import { useTranslation } from '../../shared/LanguageContext';

interface PostedOpportunity {
  id: string;
  title: string;
  body: string;
  link?: string;
  postedAt: string;
}

export const AdvisingPage: React.FC = () => {
  const { t, language } = useTranslation('faculty');
  const isAr = language === 'ar';

  const [requests, setRequests] = useState<AdvisingRequest[]>(mockAdvisingRequests);
  const [postedOpps, setPostedOpps] = useState<PostedOpportunity[]>([
    {
      id: 'fop-1',
      title: 'Looking for 2 Undergraduate Research Assistants (Spring 2027)',
      body: 'Assist with literature review and data preparation (~6 hrs/week). Message on Campus Chat or visit Room 304.',
      postedAt: 'Yesterday',
    },
  ]);

  const [showShareOpp, setShowShareOpp] = useState(false);
  const [oppTitle, setOppTitle] = useState('');
  const [oppBody, setOppBody] = useState('');
  const [oppLink, setOppLink] = useState('');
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
    if (!oppTitle.trim() || !oppBody.trim()) return;
    setPostedOpps((prev) => [
      {
        id: 'fop-' + Date.now(),
        title: oppTitle.trim(),
        body: oppBody.trim(),
        link: oppLink.trim() || undefined,
        postedAt: 'Just now',
      },
      ...prev,
    ]);
    showToast(
      t('ui.faculty_pages_AdvisingPage.published_to_student_opportuniti', { v0: oppTitle.trim() })
    );
    setOppTitle('');
    setOppBody('');
    setOppLink('');
    setShowShareOpp(false);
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
              {t('ui.faculty_pages_AdvisingPage.academic_advising_opportunities')}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {t('ui.faculty_pages_AdvisingPage.approve_registration_loads_again')}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowShareOpp((v) => !v)}
            className="inline-flex items-center gap-1.5 h-10 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>{t('ui.faculty_pages_AdvisingPage.post_opportunity')}</span>
          </button>
        </div>

        {showShareOpp && (
          <form
            onSubmit={handlePublishOpp}
            className="bg-white border border-blue-200 rounded-2xl p-5 shadow-sm space-y-3 text-xs"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <span className="font-extrabold text-slate-900 flex items-center gap-1.5">
                <Megaphone className="w-4 h-4 text-blue-600" />
                {t('ui.faculty_pages_AdvisingPage.post_to_student_opportunities_an')}
              </span>
              <button
                type="button"
                onClick={() => setShowShareOpp(false)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <input
                type="text"
                required
                value={oppTitle}
                onChange={(e) => setOppTitle(e.target.value)}
                placeholder={t('ui.faculty_pages_AdvisingPage.post_title')}
                className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500"
              />
            </div>

            <textarea
              rows={3}
              required
              value={oppBody}
              onChange={(e) => setOppBody(e.target.value)}
              placeholder={
                t('ui.faculty_pages_AdvisingPage.write_the_announcement_details_a')
              }
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 resize-none"
            />

            <div>
              <input
                type="url"
                value={oppLink}
                onChange={(e) => setOppLink(e.target.value)}
                placeholder={t('ui.faculty_pages_AdvisingPage.external_link_optional_https')}
                className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="h-9 px-5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold cursor-pointer"
              >
                {t('ui.faculty_pages_AdvisingPage.publish_to_students')}
              </button>
            </div>
          </form>
        )}

        {/* Posted Opportunities List */}
        {postedOpps.length > 0 && (
          <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {t('ui.faculty_pages_AdvisingPage.your_published_opportunities')}
            </h2>
            <div className="divide-y divide-slate-100">
              {postedOpps.map((op) => (
                <div
                  key={op.id}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">{op.title}</span>
                      <span className="text-slate-400">• {op.postedAt}</span>
                    </div>
                    <p className="text-slate-600">{op.body}</p>
                    {op.link && (
                      <div className="flex items-center gap-3 text-[11px] text-slate-500">
                        <span className="inline-flex items-center gap-1 text-blue-600">
                          <ExternalLink className="w-3 h-3" />
                          {op.link}
                        </span>
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setPostedOpps((prev) => prev.filter((x) => x.id !== op.id))}
                    className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 cursor-pointer self-start sm:self-center"
                    aria-label="Delete post"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Advising Requests */}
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
                        <span>{t('ui.faculty_pages_AdvisingPage.approved')}</span>
                      </span>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => updateStatus(req.id, 'approved')}
                          className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
                        >
                          {t('ui.faculty_pages_AdvisingPage.approve_load')}
                        </button>
                        <button
                          type="button"
                          onClick={() => updateStatus(req.id, 'flagged')}
                          className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 rounded-lg text-xs font-semibold cursor-pointer"
                        >
                          {t('ui.faculty_pages_AdvisingPage.flag_overload')}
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

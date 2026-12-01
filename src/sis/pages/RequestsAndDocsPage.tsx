import React, { useState } from 'react';
import { FileText, Stethoscope, Star, CheckCircle2, Plus } from 'lucide-react';
import { useTranslation } from '../../shared/LanguageContext';

interface DocRequest {
  id: string;
  type: string;
  feeEgp: number;
  status: 'Requested' | 'Printing' | 'Ready at Window 3';
  date: string;
}

interface ExcusePetition {
  id: string;
  courseCode: string;
  dateMissed: string;
  reason: string;
  status: 'Pending Faculty Review' | 'Approved' | 'Rejected';
}

export const RequestsAndDocsPage: React.FC = () => {
  const { t, language } = useTranslation('sis');
  const isAr = language === 'ar';

  const [tab, setTab] = useState<'docs' | 'excuses' | 'evals'>('docs');

  const [docs, setDocs] = useState<DocRequest[]>(() => [
    { id: 'DOC-402', type: t('ui.sis_pages_RequestsAndDocsPage.doc_402_type'), feeEgp: 50, status: 'Ready at Window 3', date: 'Nov 22, 2026' },
    { id: 'DOC-389', type: t('ui.sis_pages_RequestsAndDocsPage.doc_389_type'), feeEgp: 100, status: 'Printing', date: 'Nov 24, 2026' },
  ]);
  const [newDocType, setNewDocType] = useState(() =>
    t('ui.sis_pages_RequestsAndDocsPage.doc_opt_enrollment')
  );

  const [excuses, setExcuses] = useState<ExcusePetition[]>([
    { id: 'exc-1', courseCode: 'CS302', dateMissed: '2026-11-18', reason: 'Medical clinic certificate (fever & flu) — Lab #3', status: 'Pending Faculty Review' },
  ]);
  const [excCourse, setExcCourse] = useState('CS301');
  const [excDate, setExcDate] = useState('2026-11-25');
  const [excReason, setExcReason] = useState('');

  const [evals, setEvals] = useState([
    { code: 'CS301', name: 'Advanced Algorithms', doctor: 'Prof. Dr. Ahmed Mansour', rating: 5, completed: true },
    { code: 'CS302', name: 'Operating Systems', doctor: 'Dr. Khaled Radwan', rating: 0, completed: false },
    { code: 'AI304', name: 'Deep Learning', doctor: 'Dr. Mona El-Sayed', rating: 0, completed: false },
  ]);

  const handleRequestDoc = (e: React.FormEvent) => {
    e.preventDefault();
    setDocs([
      {
        id: 'DOC-' + Math.floor(410 + Math.random() * 500),
        type: newDocType,
        feeEgp: 50,
        status: 'Requested',
        date: 'Today',
      },
      ...docs,
    ]);
  };

  const handleSubmitExcuse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!excReason.trim()) return;
    setExcuses([
      {
        id: 'exc-' + Date.now(),
        courseCode: excCourse,
        dateMissed: excDate,
        reason: excReason.trim(),
        status: 'Pending Faculty Review',
      },
      ...excuses,
    ]);
    setExcReason('');
  };

  const handleRateCourse = (code: string, rating: number) => {
    setEvals((prev) => prev.map((ev) => (ev.code === code ? { ...ev, rating, completed: true } : ev)));
  };

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-slate-50">
      <div className="max-w-5xl mx-auto space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">
              {t('ui.sis_pages_RequestsAndDocsPage.document_requests_excuses_evalua')}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              {t('ui.sis_pages_RequestsAndDocsPage.request_student_affairs_certific')}
            </p>
          </div>

          <div className="flex items-center gap-1 bg-slate-200/70 p-1 rounded-xl text-xs font-semibold self-start">
            <button
              type="button"
              onClick={() => setTab('docs')}
              className={`px-3 py-1.5 rounded-lg cursor-pointer ${tab === 'docs' ? 'bg-white text-blue-700 shadow-2xs' : 'text-slate-600'}`}
            >
              {t('ui.sis_pages_RequestsAndDocsPage.documents')}
            </button>
            <button
              type="button"
              onClick={() => setTab('excuses')}
              className={`px-3 py-1.5 rounded-lg cursor-pointer ${tab === 'excuses' ? 'bg-white text-blue-700 shadow-2xs' : 'text-slate-600'}`}
            >
              {t('ui.sis_pages_RequestsAndDocsPage.medical_excuses')}
            </button>
            <button
              type="button"
              onClick={() => setTab('evals')}
              className={`px-3 py-1.5 rounded-lg cursor-pointer ${tab === 'evals' ? 'bg-white text-blue-700 shadow-2xs' : 'text-slate-600'}`}
            >
              {t('ui.sis_pages_RequestsAndDocsPage.course_evals')}
            </button>
          </div>
        </div>

        {tab === 'docs' && (
          <div className="space-y-4">
            <form onSubmit={handleRequestDoc} className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs flex flex-col sm:flex-row gap-2 text-xs">
              <select
                value={newDocType}
                onChange={(e) => setNewDocType(e.target.value)}
                className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-semibold"
              >
                <option value={t('ui.sis_pages_RequestsAndDocsPage.doc_opt_enrollment')}>{t('ui.sis_pages_RequestsAndDocsPage.doc_opt_enrollment_label')}</option>
                <option value={t('ui.sis_pages_RequestsAndDocsPage.doc_opt_transcript')}>{t('ui.sis_pages_RequestsAndDocsPage.doc_opt_transcript_label')}</option>
                <option value={t('ui.sis_pages_RequestsAndDocsPage.doc_opt_military')}>{t('ui.sis_pages_RequestsAndDocsPage.doc_opt_military_label')}</option>
                <option value={t('ui.sis_pages_RequestsAndDocsPage.doc_opt_id_card')}>{t('ui.sis_pages_RequestsAndDocsPage.doc_opt_id_card_label')}</option>
              </select>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{t('ui.sis_pages_RequestsAndDocsPage.request_document')}</span>
              </button>
            </form>

            <div className="bg-white border border-slate-200 rounded-xl shadow-2xs divide-y divide-slate-100">
              {docs.map((d) => (
                <div key={d.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div className="flex items-start gap-2.5">
                    <FileText className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="font-bold text-slate-900">{d.type}</p>
                      <p className="text-[11px] text-slate-500 font-mono">#{d.id} • {d.date} • Stamp Fee: {d.feeEgp} EGP</p>
                    </div>
                  </div>
                  <span
                    className={`self-start sm:self-center px-2.5 py-1 rounded-lg font-bold border text-[11px] ${
                      d.status === 'Ready at Window 3'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-amber-50 text-amber-800 border-amber-200'
                    }`}
                  >
                    {d.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'excuses' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <form onSubmit={handleSubmitExcuse} className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-3 text-xs">
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <Stethoscope className="w-4 h-4 text-blue-600" />
                <span>{t('ui.sis_pages_RequestsAndDocsPage.submit_absence_excuse_petition')}</span>
              </h2>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={excCourse}
                  onChange={(e) => setExcCourse(e.target.value)}
                  className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-semibold"
                >
                  <option value="CS301">CS301</option>
                  <option value="CS302">CS302</option>
                  <option value="AI304">AI304</option>
                </select>
                <input
                  type="date"
                  value={excDate}
                  onChange={(e) => setExcDate(e.target.value)}
                  className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono"
                />
              </div>
              <textarea
                rows={3}
                required
                value={excReason}
                onChange={(e) => setExcReason(e.target.value)}
                placeholder={t('ui.sis_pages_RequestsAndDocsPage.describe_medical_emergency_reaso')}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold cursor-pointer"
              >
                {t('ui.sis_pages_RequestsAndDocsPage.send_to_course_instructor')}
              </button>
            </form>

            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-3">
              <h2 className="text-sm font-bold text-slate-900">{t('ui.sis_pages_RequestsAndDocsPage.submitted_excuses')}</h2>
              <div className="divide-y divide-slate-100">
                {excuses.map((ex) => (
                  <div key={ex.id} className="py-3 space-y-1 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-blue-700">{ex.courseCode} • {ex.dateMissed}</span>
                      <span className="text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded">
                        {ex.status}
                      </span>
                    </div>
                    <p className="text-slate-600">{ex.reason}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'evals' && (
          <div className="bg-white border border-slate-200 rounded-xl shadow-2xs divide-y divide-slate-100">
            {evals.map((ev) => (
              <div key={ev.code} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded">{ev.code}</span>
                    <span className="font-bold text-slate-900 text-sm">{ev.name}</span>
                  </div>
                  <p className="text-slate-500 mt-0.5">{ev.doctor}</p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => handleRateCourse(ev.code, star)}
                        className="p-0.5 cursor-pointer"
                        aria-label={`Rate ${star} stars`}
                      >
                        <Star
                          className={`w-4 h-4 ${
                            star <= ev.rating ? 'text-amber-500 fill-amber-400' : 'text-slate-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  {ev.completed && (
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Completed</span>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};


import React, { useMemo, useState } from 'react';
import {
  ShieldCheck,
  Search,
  Plus,
  CheckCircle2,
  Clock,
  FileText,
  CreditCard,
  BookOpen,
  GraduationCap,
  X,
  Lock,
} from 'lucide-react';
import { useTranslation } from '../../shared/LanguageContext';
import {
  SisInquiryCategory as InquiryCategory,
  SisOfficialInquiry as OfficialInquiry,
  INITIAL_SIS_OFFICIAL_INQUIRIES as INITIAL_INQUIRIES,
} from '../data/academicExtendedData';

export const OfficialInquiriesPage: React.FC = () => {
  const { t } = useTranslation('sis');

  const [inquiries, setInquiries] = useState<OfficialInquiry[]>(INITIAL_INQUIRIES);
  const [categoryFilter, setCategoryFilter] = useState<'all' | InquiryCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAskModal, setShowAskModal] = useState(false);

  const [newCategory, setNewCategory] = useState<InquiryCategory>('paperwork');
  const [newTitle, setNewTitle] = useState('');
  const [newQuestion, setNewQuestion] = useState('');

  const categoryMeta: Record<
    InquiryCategory,
    { label: string; icon: React.ComponentType<{ className?: string }>; badge: string }
  > = {
    paperwork: {
      label: t('ui.sis_pages_OfficialInquiriesPage.cat_paperwork'),
      icon: FileText,
      badge: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    registration: {
      label: t('ui.sis_pages_OfficialInquiriesPage.cat_registration'),
      icon: BookOpen,
      badge: 'bg-violet-50 text-violet-700 border-violet-200',
    },
    tuition: {
      label: t('ui.sis_pages_OfficialInquiriesPage.cat_tuition'),
      icon: CreditCard,
      badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    exams: {
      label: t('ui.sis_pages_OfficialInquiriesPage.cat_exams'),
      icon: GraduationCap,
      badge: 'bg-amber-50 text-amber-800 border-amber-200',
    },
  };

  const filtered = useMemo(() => {
    return inquiries.filter((inq) => {
      if (categoryFilter !== 'all' && inq.category !== categoryFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const titleText = inq.titleKey ? t(inq.titleKey) : inq.title;
        const questionText = inq.questionKey ? t(inq.questionKey) : inq.question;
        const replyText = inq.officialReplyKey ? t(inq.officialReplyKey) : inq.officialReply || '';
        const hay = `${titleText} ${questionText} ${replyText}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [inquiries, categoryFilter, searchQuery, t]);

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newQuestion.trim()) return;
    setInquiries((prev) => [
      {
        id: 'inq-' + Date.now(),
        category: newCategory,
        title: newTitle.trim(),
        question: newQuestion.trim(),
        askedBy: 'Kareem Tarek (Level 3)',
        askedAt: 'Just now',
        status: 'pending',
      },
      ...prev,
    ]);
    setNewTitle('');
    setNewQuestion('');
    setShowAskModal(false);
  };

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-[#f8fafc]">
      <div className="max-w-5xl mx-auto space-y-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                {t('ui.sis_pages_OfficialInquiriesPage.official_inquiries_paperwork_q_a')}
              </h1>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5" />
                {t('ui.sis_pages_OfficialInquiriesPage.officials_only_replies')}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {t('ui.sis_pages_OfficialInquiriesPage.ask_about_paperwork_registration')}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAskModal(true)}
            className="inline-flex items-center gap-1.5 h-10 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>{t('ui.sis_pages_OfficialInquiriesPage.ask_official_question')}</span>
          </button>
        </div>

        {/* Search & Category Filters */}
        <div className="bg-white border border-slate-200 rounded-2xl p-3.5 space-y-3 shadow-2xs">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                t('ui.sis_pages_OfficialInquiriesPage.search_answered_official_questio')
              }
              className="w-full h-9 pl-9 pr-3 rtl:pr-9 rtl:pl-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white focus:border-blue-500"
            />
          </div>

          <div className="flex items-center gap-1.5 flex-wrap text-xs">
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${
                categoryFilter === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {t('ui.sis_pages_OfficialInquiriesPage.all_topics')}
            </button>
            {(Object.keys(categoryMeta) as InquiryCategory[]).map((cat) => {
              const meta = categoryMeta[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${
                    categoryFilter === cat
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {meta.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Inquiries List */}
        <div className="space-y-3.5">
          {filtered.map((inq) => {
            const meta = categoryMeta[inq.category];
            const Icon = meta.icon;
            return (
              <article
                key={inq.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-3"
              >
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-md border ${meta.badge}`}
                    >
                      <Icon className="w-3 h-3" />
                      {meta.label}
                    </span>
                    <span className="text-xs text-slate-400">
                      {inq.askedBy} • {inq.askedAt}
                    </span>
                  </div>

                  {inq.status === 'answered' ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {t('ui.sis_pages_OfficialInquiriesPage.official_answer')}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                      <Clock className="w-3.5 h-3.5" />
                      {t('ui.sis_pages_OfficialInquiriesPage.awaiting_official_reply')}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-sm sm:text-[15px] font-bold text-slate-900">
                    {inq.titleKey ? t(inq.titleKey) : inq.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {inq.questionKey ? t(inq.questionKey) : inq.question}
                  </p>
                </div>

                {inq.officialReply ? (
                  <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-1.5">
                    <div className="flex items-center justify-between gap-2 flex-wrap text-xs">
                      <span className="inline-flex items-center gap-1.5 font-bold text-emerald-800">
                        <ShieldCheck className="w-4 h-4 text-emerald-600" />
                        <span>{inq.repliedByKey ? t(inq.repliedByKey) : inq.repliedBy}</span>
                        <span className="text-[10px] font-semibold bg-white border border-emerald-200 px-2 py-0.5 rounded-full text-emerald-700">
                          {inq.officialRole}
                        </span>
                      </span>
                      <span className="text-[11px] text-emerald-700/80">{inq.repliedAt}</span>
                    </div>
                    <p className="text-xs text-slate-800 leading-relaxed">
                      {inq.officialReplyKey ? t(inq.officialReplyKey) : inq.officialReply}
                    </p>
                  </div>
                ) : (
                  <div className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px] text-slate-500 inline-flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-slate-400" />
                    <span>
                      {t('ui.sis_pages_OfficialInquiriesPage.replies_are_restricted_to_verifi')}
                    </span>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* Ask Official Question Modal */}
      {showAskModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[2px]"
          onClick={() => setShowAskModal(false)}
        >
          <form
            onSubmit={handleSubmitInquiry}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-5 shadow-xl space-y-4 text-xs"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-extrabold text-slate-900">
                {t('ui.sis_pages_OfficialInquiriesPage.submit_official_inquiry')}
              </h3>
              <button
                type="button"
                onClick={() => setShowAskModal(false)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                {t('ui.sis_pages_OfficialInquiriesPage.department_category')}
              </label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as InquiryCategory)}
                className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
              >
                <option value="paperwork">
                  {t('ui.sis_pages_OfficialInquiriesPage.paperwork_certificates')}
                </option>
                <option value="registration">
                  {t('ui.sis_pages_OfficialInquiriesPage.registration_bylaws')}
                </option>
                <option value="tuition">{t('ui.sis_pages_OfficialInquiriesPage.tuition_fawry')}</option>
                <option value="exams">{t('ui.sis_pages_OfficialInquiriesPage.exams_excuses')}</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                {t('ui.sis_pages_OfficialInquiriesPage.subject')}
              </label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder={
                  t('ui.sis_pages_OfficialInquiriesPage.e_g_steps_for_authenticated_tran')
                }
                className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                {t('ui.sis_pages_OfficialInquiriesPage.details')}
              </label>
              <textarea
                rows={4}
                required
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                placeholder={
                  t('ui.sis_pages_OfficialInquiriesPage.describe_your_paperwork_or_regul')
                }
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold cursor-pointer"
            >
              {t('ui.sis_pages_OfficialInquiriesPage.send_to_university_officials')}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};


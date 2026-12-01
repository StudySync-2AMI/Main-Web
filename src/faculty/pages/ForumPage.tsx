import React, { useMemo, useState } from 'react';
import { ShieldCheck, Send, Clock, FileText, CreditCard, BookOpen, GraduationCap } from 'lucide-react';
import { useTranslation } from '../../shared/LanguageContext';
import {
  FacultyInquiryCategory as InquiryCategory,
  FacultyOfficialInquiry as OfficialInquiry,
  INITIAL_FACULTY_OFFICIAL_INQUIRIES as INITIAL_OFFICIAL_INQUIRIES,
} from '../data/facultyData';

export const ForumPage: React.FC = () => {
  const { t } = useTranslation('faculty');

  const [inquiries, setInquiries] = useState<OfficialInquiry[]>(INITIAL_OFFICIAL_INQUIRIES);
  const [categoryFilter, setCategoryFilter] = useState<'all' | InquiryCategory>('all');
  const [draftReplies, setDraftReplies] = useState<Record<string, string>>({});

  const categoryLabel: Record<InquiryCategory, string> = {
    paperwork: t('ui.faculty_pages_ForumPage.paperwork_certificates'),
    registration: t('ui.faculty_pages_ForumPage.registration_bylaws'),
    tuition: t('ui.faculty_pages_ForumPage.tuition_fawry'),
    exams: t('ui.faculty_pages_ForumPage.exams_excuses'),
  };

  const categoryIcon: Record<InquiryCategory, React.ComponentType<{ className?: string }>> = {
    paperwork: FileText,
    registration: BookOpen,
    tuition: CreditCard,
    exams: GraduationCap,
  };

  const filtered = useMemo(() => {
    return inquiries.filter((i) => categoryFilter === 'all' || i.category === categoryFilter);
  }, [inquiries, categoryFilter]);

  const handlePublishReply = (id: string) => {
    const reply = draftReplies[id]?.trim();
    if (!reply) return;
    setInquiries((prev) =>
      prev.map((q) =>
        q.id === id
          ? {
              ...q,
              status: 'answered',
              officialReply: reply,
              officialRole: 'Academic & Student Affairs',
            }
          : q
      )
    );
  };

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-[#f8fafc]">
      <div className="max-w-5xl mx-auto space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {t('ui.faculty_pages_ForumPage.official_student_inquiries_desk')}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {t('ui.faculty_pages_ForumPage.publish_official_replies_to_stud')}
            </p>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap text-xs">
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${
                categoryFilter === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'bg-white border border-slate-200 text-slate-600'
              }`}
            >
              {t('ui.faculty_pages_ForumPage.all')}
            </button>
            {(Object.keys(categoryLabel) as InquiryCategory[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-600'
                }`}
              >
                {categoryLabel[cat]}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filtered.map((q) => {
            const Icon = categoryIcon[q.category];
            return (
              <div
                key={q.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-3"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded">
                      <Icon className="w-3 h-3" />
                      {categoryLabel[q.category]}
                    </span>
                    <span className="text-xs font-bold text-slate-800">{q.studentName}</span>
                    <span className="text-xs font-mono text-slate-400">#{q.studentId}</span>
                    <span className="text-xs text-slate-400">• {q.askedAt}</span>
                  </div>

                  {q.status === 'answered' ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{t('ui.faculty_pages_ForumPage.official_reply_published')}</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{t('ui.faculty_pages_ForumPage.needs_official_reply')}</span>
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-900">{q.title}</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{q.question}</p>
                </div>

                {q.officialReply ? (
                  <div className="p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-xl text-xs text-slate-800">
                    <span className="font-bold text-emerald-800 block mb-0.5">
                      {t('ui.faculty_pages_ForumPage.official_reply_role', { role: q.officialRole || '' })}
                    </span>
                    <p>{q.officialReply}</p>
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row gap-2 pt-1">
                    <input
                      type="text"
                      value={draftReplies[q.id] || ''}
                      onChange={(e) =>
                        setDraftReplies((prev) => ({ ...prev, [q.id]: e.target.value }))
                      }
                      placeholder={
                        t('ui.faculty_pages_ForumPage.write_official_reply_visible_in_')
                      }
                      className="flex-1 h-9 px-3 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => handlePublishReply(q.id)}
                      className="inline-flex items-center justify-center gap-1.5 h-9 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold cursor-pointer shrink-0"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{t('ui.faculty_pages_ForumPage.publish_official_reply')}</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

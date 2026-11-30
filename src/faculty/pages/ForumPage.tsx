import React, { useMemo, useState } from 'react';
import { ShieldCheck, Send, Clock, FileText, CreditCard, BookOpen, GraduationCap } from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';

type InquiryCategory = 'paperwork' | 'registration' | 'tuition' | 'exams';

interface OfficialInquiry {
  id: string;
  category: InquiryCategory;
  studentName: string;
  studentId: string;
  title: string;
  question: string;
  askedAt: string;
  status: 'pending' | 'answered';
  officialReply?: string;
  officialRole?: string;
}

const INITIAL_OFFICIAL_INQUIRIES: OfficialInquiry[] = [
  {
    id: 'inq-4',
    category: 'registration',
    studentName: 'Kareem Tarek El-Masry',
    studentId: '202401842',
    title: 'Overload Petition (21 Credit Hours) for Graduation Semester',
    question:
      'My GPA is 3.68 and I need 21 credits in Spring 2027 to graduate on time. Who signs the overload form?',
    askedAt: '30 mins ago',
    status: 'pending',
  },
  {
    id: 'inq-1',
    category: 'paperwork',
    studentName: 'Kareem Tarek El-Masry',
    studentId: '202401842',
    title: 'Stamping Enrollment Certificate for Passport / Embassy',
    question:
      'After requesting an Arabic/English Enrollment Certificate from Document Requests, do I need to bring a physical stamp or is the QR code stamped at Student Affairs Room 102?',
    askedAt: '2 hours ago',
    status: 'answered',
    officialReply:
      'For embassies and external government entities, collect the printed copy from Student Affairs Window 3 (Ground Floor, Bldg A) within 24 hours of payment to receive the official university seal.',
    officialRole: 'Student Affairs Office',
  },
  {
    id: 'inq-2',
    category: 'exams',
    studentName: 'Salma Mahmoud Ali',
    studentId: '202401788',
    title: 'Medical Excuse Submission Window for Missed Midterm',
    question:
      'If a student is hospitalized on the day of a midterm, what is the maximum deadline to submit the stamped hospital report?',
    askedAt: 'Yesterday',
    status: 'answered',
    officialReply:
      'Per Faculty Bylaws Art. 14, stamped medical reports from a university or government hospital must be uploaded to SIS Requests AND handed to Student Affairs within 72 hours of the exam date.',
    officialRole: 'Vice Dean / Academic Office',
  },
];

export const ForumPage: React.FC = () => {
  const { language } = useTranslation();
  const isAr = language === 'ar';

  const [inquiries, setInquiries] = useState<OfficialInquiry[]>(INITIAL_OFFICIAL_INQUIRIES);
  const [categoryFilter, setCategoryFilter] = useState<'all' | InquiryCategory>('all');
  const [draftReplies, setDraftReplies] = useState<Record<string, string>>({});

  const categoryLabel: Record<InquiryCategory, string> = {
    paperwork: isAr ? 'الأوراق والشهادات' : 'Paperwork & Certificates',
    registration: isAr ? 'التسجيل واللوائح' : 'Registration & Bylaws',
    tuition: isAr ? 'المصروفات وفوري' : 'Tuition & Fawry',
    exams: isAr ? 'الامتحانات والأعذار' : 'Exams & Excuses',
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
              {isAr ? 'مكتب الرد على استفسارات شؤون الطلاب' : 'Official Student Inquiries Desk'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {isAr
                ? 'الردود الرسمية المعتمدة على استفسارات الأوراق، اللوائح، والأعذار تظهر في بوابة ابن الهيثم (SIS).'
                : 'Publish official replies to student paperwork, bylaws, and administrative inquiries in the SIS Portal.'}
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
              {isAr ? 'الكل' : 'All'}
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
                      <span>{isAr ? 'تم الرد رسمياً' : 'Official Reply Published'}</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{isAr ? 'بانتظار الرد' : 'Needs Official Reply'}</span>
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
                      {isAr ? 'الرد الرسمي:' : `Official Reply (${q.officialRole}):`}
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
                        isAr
                          ? 'اكتب الرد الرسمي (يظهر للطالب وجميع الطلاب في بوابة SIS)...'
                          : 'Write official reply (visible in SIS Official Inquiries)...'
                      }
                      className="flex-1 h-9 px-3 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => handlePublishReply(q.id)}
                      className="inline-flex items-center justify-center gap-1.5 h-9 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold cursor-pointer shrink-0"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{isAr ? 'نشر الرد الرسمي' : 'Publish Official Reply'}</span>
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

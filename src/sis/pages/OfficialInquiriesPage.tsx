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
import { useTranslation } from '../context/LanguageContext';

type InquiryCategory = 'paperwork' | 'registration' | 'tuition' | 'exams';

interface OfficialInquiry {
  id: string;
  category: InquiryCategory;
  title: string;
  titleAr: string;
  question: string;
  questionAr: string;
  askedBy: string;
  askedAt: string;
  status: 'answered' | 'pending';
  officialReply?: string;
  officialReplyAr?: string;
  repliedBy?: string;
  repliedByAr?: string;
  officialRole?: string;
  repliedAt?: string;
}

const INITIAL_INQUIRIES: OfficialInquiry[] = [
  {
    id: 'inq-1',
    category: 'paperwork',
    title: 'Stamping Enrollment Certificate for Passport / Embassy',
    titleAr: 'ختم قيد الطالب الموجه للسفارة أو الجوازات',
    question:
      'After requesting an Arabic/English Enrollment Certificate from Document Requests, do I need to bring a physical stamp or is the QR code stamped at Student Affairs Room 102?',
    questionAr:
      'بعد طلب شهادة القيد من البوابة، هل أحتاج لختم النسر ورقياً أم يكفي رمز التحقق أم أتوجه لغرفة شؤون الطلاب ١٠٢؟',
    askedBy: 'Kareem Tarek (Level 3)',
    askedAt: '2 hours ago',
    status: 'answered',
    officialReply:
      'For embassies and external government entities, collect the printed copy from Student Affairs Window 3 (Ground Floor, Bldg A) within 24 hours of payment to receive the official university seal.',
    officialReplyAr:
      'للسفارات والجهات الخارجية، يرجى استلام النسخة الورقية من شباك ٣ بشؤون الطلاب (الدور الأرضي، مبنى أ) خلال ٢٤ ساعة من السداد للحصول على ختم شعار الجمهورية.',
    repliedBy: 'Mr. Hossam El-Din',
    repliedByAr: 'أ. حسام الدين — مدير شؤون الطلاب',
    officialRole: 'Student Affairs Office',
    repliedAt: '1 hour ago',
  },
  {
    id: 'inq-2',
    category: 'exams',
    title: 'Medical Excuse Submission Window for Missed Midterm',
    titleAr: 'مهلة تقديم العذر الطبي للامتحان النصفي',
    question:
      'If a student is hospitalized on the day of a midterm, what is the maximum deadline to submit the stamped hospital report?',
    questionAr:
      'في حال دخول المستشفى يوم امتحان الميدتيرم، ما هي أقصى مهلة لتقديم التقرير الطبي المعتمد؟',
    askedBy: 'Salma Mahmoud (Level 2)',
    askedAt: 'Yesterday',
    status: 'answered',
    officialReply:
      'Per Faculty Bylaws Art. 14, stamped medical reports from a university or government hospital must be uploaded to SIS Requests AND handed to Student Affairs within 72 hours of the exam date.',
    officialReplyAr:
      'طبقاً للائحة الكلية مادة ١٤، يجب رفع التقرير الطبي المعتمد من مستشفى جامعي أو حكومي على البوابة وتسليمه لشؤون الطلاب خلال ٧٢ ساعة من موعد الامتحان.',
    repliedBy: 'Prof. Dr. Ahmed Mansour',
    repliedByAr: 'أ.د. أحمد منصور — وكيل الكلية لشؤون التعليم',
    officialRole: 'Vice Dean / Academic Office',
    repliedAt: 'Yesterday',
  },
  {
    id: 'inq-3',
    category: 'tuition',
    title: 'Fawry Reference Expired Before Tuition Payment',
    titleAr: 'انتهاء صلاحية كود فوري قبل سداد المصروفات',
    question:
      'My Fawry reference number expired after 48 hours. Will generating a new code apply late fees automatically?',
    questionAr:
      'انتهت صلاحية كود الدفع عبر فوري بعد ٤٨ ساعة. هل إصدار كود جديد يضيف غرامة تأخير تلقائياً؟',
    askedBy: 'Omar Sherif (Level 3)',
    askedAt: '2 days ago',
    status: 'answered',
    officialReply:
      'No late fee is applied as long as payment is completed before the semester registration close date (Dec 10). Simply click "Generate New Fawry Code" under Tuition & Billing.',
    officialReplyAr:
      'لا تُحتسب أي غرامة طالما تم السداد قبل إغلاق فترة التسجيل (١٠ ديسمبر). يمكنك إعادة إصدار كود فوري جديد من صفحة المصروفات.',
    repliedBy: 'Mrs. Maha Ibrahim',
    repliedByAr: 'أ. مها إبراهيم — الإدارة المالية',
    officialRole: 'Finance & Billing Office',
    repliedAt: '2 days ago',
  },
  {
    id: 'inq-4',
    category: 'registration',
    title: 'Overload Petition (21 Credit Hours) for Graduation Semester',
    titleAr: 'التماس زيادة العبء الدراسي إلى ٢١ ساعة لخريجي الفصل القادم',
    question:
      'My GPA is 3.68 and I need 21 credits in Spring 2027 to graduate on time. Who signs the overload form?',
    questionAr:
      'معدلي التراكمي ٣.٦٨ وأحتاج تسجيل ٢١ ساعة في فصل الربيع للتخرج في الموعد. ما هي خطوات اعتماد الالتماس؟',
    askedBy: 'Kareem Tarek (Level 3)',
    askedAt: '30 mins ago',
    status: 'pending',
  },
];

export const OfficialInquiriesPage: React.FC = () => {
  const { language } = useTranslation();
  const isAr = language === 'ar';

  const [inquiries, setInquiries] = useState<OfficialInquiry[]>(INITIAL_INQUIRIES);
  const [categoryFilter, setCategoryFilter] = useState<'all' | InquiryCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAskModal, setShowAskModal] = useState(false);

  const [newCategory, setNewCategory] = useState<InquiryCategory>('paperwork');
  const [newTitle, setNewTitle] = useState('');
  const [newQuestion, setNewQuestion] = useState('');

  const categoryMeta: Record<
    InquiryCategory,
    { label: string; labelAr: string; icon: React.ComponentType<{ className?: string }>; badge: string }
  > = {
    paperwork: {
      label: 'Paperwork & Certificates',
      labelAr: 'الأوراق والشهادات',
      icon: FileText,
      badge: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    registration: {
      label: 'Registration & Bylaws',
      labelAr: 'التسجيل واللوائح',
      icon: BookOpen,
      badge: 'bg-violet-50 text-violet-700 border-violet-200',
    },
    tuition: {
      label: 'Tuition & Fawry',
      labelAr: 'المصروفات وفوري',
      icon: CreditCard,
      badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    exams: {
      label: 'Exams & Excuses',
      labelAr: 'الامتحانات والأعذار',
      icon: GraduationCap,
      badge: 'bg-amber-50 text-amber-800 border-amber-200',
    },
  };

  const filtered = useMemo(() => {
    return inquiries.filter((inq) => {
      if (categoryFilter !== 'all' && inq.category !== categoryFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay =
          `${inq.title} ${inq.titleAr} ${inq.question} ${inq.officialReply || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [inquiries, categoryFilter, searchQuery]);

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newQuestion.trim()) return;
    setInquiries((prev) => [
      {
        id: 'inq-' + Date.now(),
        category: newCategory,
        title: newTitle.trim(),
        titleAr: newTitle.trim(),
        question: newQuestion.trim(),
        questionAr: newQuestion.trim(),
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
                {isAr ? 'الاستفسارات الرسمية وشؤون الطلاب' : 'Official Inquiries & Paperwork Q&A'}
              </h1>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5" />
                {isAr ? 'ردود رسمية فقط' : 'Officials-Only Replies'}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {isAr
                ? 'اسأل عن الأوراق الرسمية، التسجيل، المصروفات، أو الأعذار — ويجيبك موظفو شؤون الطلاب واللوائح فقط.'
                : 'Ask about paperwork, registration bylaws, tuition, or excuses. Only verified university officials can reply.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAskModal(true)}
            className="inline-flex items-center gap-1.5 h-10 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>{isAr ? 'إرسال استفسار رسمي' : 'Ask Official Question'}</span>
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
                isAr
                  ? 'ابحث في الأسئلة المجابة (شهادة قيد، فوري، عذر طبي، ساعات معتمدة)...'
                  : 'Search answered official questions (certificates, Fawry, medical excuse, overload)...'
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
              {isAr ? 'الكل' : 'All Topics'}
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
                  {isAr ? meta.labelAr : meta.label}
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
                      {isAr ? meta.labelAr : meta.label}
                    </span>
                    <span className="text-xs text-slate-400">
                      {inq.askedBy} • {inq.askedAt}
                    </span>
                  </div>

                  {inq.status === 'answered' ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {isAr ? 'رد رسمي معتمد' : 'Official Answer'}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                      <Clock className="w-3.5 h-3.5" />
                      {isAr ? 'بانتظار رد الموظف المختص' : 'Awaiting Official Reply'}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-sm sm:text-[15px] font-bold text-slate-900">
                    {isAr ? inq.titleAr : inq.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {isAr ? inq.questionAr : inq.question}
                  </p>
                </div>

                {inq.officialReply ? (
                  <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-1.5">
                    <div className="flex items-center justify-between gap-2 flex-wrap text-xs">
                      <span className="inline-flex items-center gap-1.5 font-bold text-emerald-800">
                        <ShieldCheck className="w-4 h-4 text-emerald-600" />
                        <span>{isAr ? inq.repliedByAr : inq.repliedBy}</span>
                        <span className="text-[10px] font-semibold bg-white border border-emerald-200 px-2 py-0.5 rounded-full text-emerald-700">
                          {inq.officialRole}
                        </span>
                      </span>
                      <span className="text-[11px] text-emerald-700/80">{inq.repliedAt}</span>
                    </div>
                    <p className="text-xs text-slate-800 leading-relaxed">
                      {isAr ? inq.officialReplyAr : inq.officialReply}
                    </p>
                  </div>
                ) : (
                  <div className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px] text-slate-500 inline-flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-slate-400" />
                    <span>
                      {isAr
                        ? 'الردود متاحة فقط لموظفي شؤون الطلاب وأعضاء هيئة التدريس.'
                        : 'Replies are restricted to verified Student Affairs & Faculty officials.'}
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
                {isAr ? 'استفسار رسمي جديد' : 'Submit Official Inquiry'}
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
                {isAr ? 'الجهة / التصنيف:' : 'Department / Category:'}
              </label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as InquiryCategory)}
                className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
              >
                <option value="paperwork">
                  {isAr ? 'الأوراق والشهادات (شؤون الطلاب)' : 'Paperwork & Certificates'}
                </option>
                <option value="registration">
                  {isAr ? 'التسجيل واللوائح' : 'Registration & Bylaws'}
                </option>
                <option value="tuition">{isAr ? 'المصروفات وفوري' : 'Tuition & Fawry'}</option>
                <option value="exams">{isAr ? 'الامتحانات والأعذار' : 'Exams & Excuses'}</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                {isAr ? 'عنوان الاستفسار:' : 'Subject:'}
              </label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder={
                  isAr ? 'مثال: خطوات استخراج بيان درجات موثق' : 'e.g. Steps for authenticated transcript'
                }
                className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                {isAr ? 'تفاصيل السؤال:' : 'Details:'}
              </label>
              <textarea
                rows={4}
                required
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                placeholder={
                  isAr
                    ? 'اكتب استفسارك بوضوح ليقوم الموظف المختص بالرد...'
                    : 'Describe your paperwork or regulation question clearly...'
                }
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold cursor-pointer"
            >
              {isAr ? 'إرسال لشؤون الطلاب' : 'Send to University Officials'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};


import React, { useMemo, useState } from 'react';
import {
  Compass,
  CheckCircle2,
  Briefcase,
  Bookmark,
  ExternalLink,
  Sparkles,
  GraduationCap,
  Calendar,
  Plus,
  Check,
  Search,
  Megaphone,
  Award,
  Share2,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';

type Discipline = 'all' | 'tech' | 'business' | 'research' | 'design';
type OpportunityCategory = 'all' | 'internship' | 'scholarship' | 'event' | 'social' | 'saved';

interface CareerTrack {
  id: string;
  discipline: Exclude<Discipline, 'all'>;
  name: string;
  nameAr: string;
  matchScore: number;
  reason: string;
  reasonAr: string;
  electives: { code: string; title: string; credits: number }[];
  skillsToBuild: string[];
  advisorNote: string;
}

interface OpportunityPost {
  id: string;
  category: Exclude<OpportunityCategory, 'all' | 'saved'>;
  discipline: Discipline;
  source: string;
  sourceType: 'LinkedIn' | 'X / Social' | 'Career Center' | 'Faculty Pick';
  postedAt: string;
  title: string;
  titleAr: string;
  summary: string;
  summaryAr: string;
  deadline: string;
  location: string;
  tags: string[];
  urgent?: boolean;
}

const TRACKS: CareerTrack[] = [
  {
    id: 'ai',
    discipline: 'tech',
    name: 'AI & Applied Data Science',
    nameAr: 'الذكاء الاصطناعي وعلوم البيانات',
    matchScore: 94,
    reason: 'Strong grades in AI304, CS301 & Statistics',
    reasonAr: 'أداء متميز في مقررات الذكاء الاصطناعي والخوارزميات والإحصاء',
    electives: [
      { code: 'AI401', title: 'Natural Language Processing', credits: 3 },
      { code: 'AI405', title: 'Computer Vision & Perception', credits: 3 },
      { code: 'STAT305', title: 'Bayesian Modeling', credits: 3 },
    ],
    skillsToBuild: ['PyTorch / Transformers', 'Experimental Evaluation', 'MLOps Basics'],
    advisorNote: 'Endorsed by Prof. Dr. Ahmed Mansour for Spring 2027 registration',
  },
  {
    id: 'product-biz',
    discipline: 'business',
    name: 'Product Management & Business Analytics',
    nameAr: 'إدارة المنتجات وتحليل الأعمال',
    matchScore: 88,
    reason: 'Balanced performance across SE301 workflows, HUM201 & presentations',
    reasonAr: 'توازن قوي في تصميم الأنظمة والأخلاقيات ومهارات العرض',
    electives: [
      { code: 'MGT302', title: 'Digital Product Strategy', credits: 3 },
      { code: 'BUS310', title: 'Data-Driven Decision Making', credits: 3 },
      { code: 'ECO205', title: 'Tech Economics & Pricing', credits: 2 },
    ],
    skillsToBuild: ['User Research', 'SQL & Funnel Metrics', 'PRDs & Roadmapping'],
    advisorNote: 'Open to Engineering, CS & Business students',
  },
  {
    id: 'research',
    discipline: 'research',
    name: 'Academic Research & Graduate Studies',
    nameAr: 'البحث العلمي والدراسات العليا',
    matchScore: 86,
    reason: 'High GPA (3.68) + strong HUM201 research ethics & seminar critique',
    reasonAr: 'معدل تراكمي مرتفع (3.68) وتميز في منهجية البحث العلمي',
    electives: [
      { code: 'RES401', title: 'Quantitative & Qualitative Methods', credits: 3 },
      { code: 'HUM305', title: 'Academic Writing & Publishing', credits: 2 },
      { code: 'GP400', title: 'Honors Thesis Track', credits: 4 },
    ],
    skillsToBuild: ['Literature Synthesis', 'LaTeX & Peer Review', 'Grant Proposals'],
    advisorNote: 'Recommended for Erasmus+ / Fulbright / DAAD applicants',
  },
  {
    id: 'design',
    discipline: 'design',
    name: 'UX Design & Human-Computer Interaction',
    nameAr: 'تصميم تجربة المستخدم والتفاعل',
    matchScore: 83,
    reason: 'Strong visual communication in ENG204 & system user flows',
    reasonAr: 'مهارات قوية في التواصل البصري وتصميم مسارات المستخدم',
    electives: [
      { code: 'HCI301', title: 'Human-Computer Interaction', credits: 3 },
      { code: 'DES310', title: 'Design Systems & Accessibility', credits: 3 },
      { code: 'PSY204', title: 'Cognitive Psychology', credits: 2 },
    ],
    skillsToBuild: ['Figma Prototyping', 'Usability Testing', 'WCAG Accessibility'],
    advisorNote: 'Great fit for interdisciplinary portfolio building',
  },
];

const INITIAL_OPPORTUNITIES: OpportunityPost[] = [
  {
    id: 'op-1',
    category: 'internship',
    discipline: 'all',
    source: 'LinkedIn • University Alumni Network',
    sourceType: 'LinkedIn',
    postedAt: '2h ago',
    title: 'Summer 2027 Multidisciplinary Analyst & Engineering Internships',
    titleAr: 'تدريبات صيف ٢٠٢٧ (تحليل أعمال، هندسة، ومنتجات رقمية)',
    summary:
      'Applications are now open for Junior-year students across Tech, Business, and Data tracks. Includes mentorship and stipends.',
    summaryAr:
      'تم فتح باب التقديم لطلاب الفرقة الثالثة في مسارات التكنولوجيا والأعمال والبيانات بمكافأة شهرية.',
    deadline: 'Closes in 4 days',
    location: 'Cairo / Hybrid',
    tags: ['Open to All Majors', 'Paid Internship'],
    urgent: true,
  },
  {
    id: 'op-2',
    category: 'scholarship',
    discipline: 'research',
    source: 'University International Office',
    sourceType: 'Career Center',
    postedAt: '5h ago',
    title: 'Erasmus+ Spring Exchange & Research Mobility Grant',
    titleAr: 'منحة التبادل الطلابي والبحث العلمي Erasmus+',
    summary:
      'Full semester tuition waiver + monthly living grant in partner European universities for students with GPA >= 3.2.',
    summaryAr:
      'منحة شاملة لإعفاء المصروفات ومخصص شهري في الجامعات الأوروبية الشريكة للطلاب بمعدل ٣.٢ فأعلى.',
    deadline: 'Dec 18',
    location: 'EU Partner Universities',
    tags: ['GPA 3.2+', 'All Faculties'],
  },
  {
    id: 'op-3',
    category: 'social',
    discipline: 'business',
    source: 'X / @EgyptTechCareers',
    sourceType: 'X / Social',
    postedAt: 'Yesterday',
    title: 'Thread: 12 Companies Hiring Fresh Grads & Interns in Q1 (No Referral Needed)',
    titleAr: 'منشور مهم: ١٢ شركة تفتح باب التقديم للتدريب بدون وساطة في الربع الأول',
    summary:
      'Curated list of verified application portals across FinTech, Healthcare Ops, Supply Chain, and AI startups.',
    summaryAr:
      'قائمة محدثة بروابط التقديم المباشرة في شركات التكنولوجيا المالية والرعاية الصحية وسلاسل الإمداد.',
    deadline: 'Rolling',
    location: 'Remote / Cairo',
    tags: ['Social Pick', 'Career Thread'],
  },
  {
    id: 'op-4',
    category: 'event',
    discipline: 'all',
    source: 'Prof. Dr. Ahmed Mansour (Advisor)',
    sourceType: 'Faculty Pick',
    postedAt: 'Yesterday',
    title: 'Campus Career Fair & CV Clinic — Building A Main Hall',
    titleAr: 'ملتقى التوظيف الجامعي ومراجعة السيرة الذاتية — مبنى أ',
    summary:
      'Bring 2 printed copies of your CV or portfolio. Faculty advisors and alumni recruiters will run 1-on-1 mock interviews.',
    summaryAr:
      'أحضر نسختين من سيرتك الذاتية. سيعقد الأساتذة والخريجون مقابلات تجريبية فردية.',
    deadline: 'Thu, Dec 5 • 10 AM',
    location: 'Bldg A • Main Hall',
    tags: ['All Majors', 'Mock Interviews'],
  },
];

export const CareerTrackPage: React.FC = () => {
  const { language } = useTranslation();
  const isAr = language === 'ar';

  const [disciplineFilter, setDisciplineFilter] = useState<Discipline>('all');
  const [pinnedTrack, setPinnedTrack] = useState('ai');
  const [shortlistedElectives, setShortlistedElectives] = useState<string[]>(['AI401']);
  const [showTrackDrawer, setShowTrackDrawer] = useState(false);

  // Opportunities Feed state
  const [oppFilter, setOppFilter] = useState<OpportunityCategory>('all');
  const [oppSearch, setOppSearch] = useState('');
  const [savedOppIds, setSavedOppIds] = useState<string[]>(['op-1']);
  const [appliedOppIds, setAppliedOppIds] = useState<string[]>([]);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const toggleElective = (code: string) => {
    const exists = shortlistedElectives.includes(code);
    setShortlistedElectives((prev) =>
      exists ? prev.filter((c) => c !== code) : [...prev, code]
    );
    showToast(
      exists
        ? isAr
          ? `تمت إزالة ${code} من خطة التسجيل`
          : `Removed ${code} from elective shortlist`
        : isAr
          ? `تمت إضافة ${code} إلى خطة الفصل القادم`
          : `Added ${code} to Spring elective shortlist`
    );
  };

  const toggleSaveOpp = (id: string) => {
    setSavedOppIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleApplyOpp = (op: OpportunityPost) => {
    if (!appliedOppIds.includes(op.id)) {
      setAppliedOppIds((prev) => [...prev, op.id]);
    }
    showToast(
      isAr ? `تم حفظ حالة التقديم لـ "${op.titleAr}"` : `Marked "${op.title}" as applied / opened`
    );
  };

  const visibleTracks = useMemo(() => {
    return TRACKS.filter(
      (t) => disciplineFilter === 'all' || t.discipline === disciplineFilter
    );
  }, [disciplineFilter]);

  const visibleOpportunities = useMemo(() => {
    return INITIAL_OPPORTUNITIES.filter((op) => {
      if (oppFilter === 'saved' && !savedOppIds.includes(op.id)) return false;
      if (oppFilter !== 'all' && oppFilter !== 'saved' && op.category !== oppFilter) return false;
      if (
        disciplineFilter !== 'all' &&
        op.discipline !== 'all' &&
        op.discipline !== disciplineFilter
      ) {
        return false;
      }
      if (oppSearch.trim()) {
        const q = oppSearch.toLowerCase();
        const hay = `${op.title} ${op.titleAr} ${op.source} ${op.tags.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [oppFilter, savedOppIds, disciplineFilter, oppSearch]);

  const activeTrackObj = TRACKS.find((t) => t.id === pinnedTrack) || TRACKS[0];

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-[#f8fafc]">
      <div className="max-w-5xl mx-auto space-y-5">
        {toastMsg && (
          <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-lg text-xs font-semibold flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* Header */}
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            {isAr ? 'الفرص، التدريبات، والمسار المهني' : 'Opportunities & Career Hub'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            {isAr
              ? 'تابع أحدث التدريبات والمنح ومنشورات التوظيف اليومية، واضبط مسارك وموادك الاختيارية عند الحاجة.'
              : 'Browse daily internships, grants, and curated career posts — and adjust your track or electives anytime.'}
          </p>
        </div>

        {/* Compact Active Track Banner (Not overwhelming, opens Track Picker Drawer on demand) */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5 text-blue-600" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {isAr ? 'مسارك الحالي:' : 'Active Track:'}
                </span>
                <span className="text-sm font-bold text-slate-900 truncate">
                  {isAr ? activeTrackObj.nameAr : activeTrackObj.name}
                </span>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                  {activeTrackObj.matchScore}% Match
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {shortlistedElectives.length > 0
                  ? `${isAr ? 'المواد الاختيارية المختارة:' : 'Shortlisted electives:'} ${shortlistedElectives.join(', ')}`
                  : isAr
                    ? 'لم يتم اختيار مواد اختيارية بعد'
                    : 'No electives shortlisted yet'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowTrackDrawer(true)}
            className="inline-flex items-center justify-center gap-2 h-9 px-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold border border-slate-200 cursor-pointer shrink-0 transition-colors"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-blue-600" />
            <span>{isAr ? 'تغيير المسار والمواد الاختيارية' : 'Change Track & Electives'}</span>
          </button>
        </div>

        {/* PRIMARY DAILY VIEW: Opportunities, Grants & Social Career Posts Feed */}
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-3.5 space-y-3 shadow-2xs">
            <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={oppSearch}
                  onChange={(e) => setOppSearch(e.target.value)}
                  placeholder={
                    isAr
                      ? 'ابحث عن تدريب، منحة، أو منشور من LinkedIn / الكلية...'
                      : 'Search internships, scholarships, LinkedIn/X posts...'
                  }
                  className="w-full h-9 pl-9 pr-3 rtl:pr-9 rtl:pl-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white focus:border-blue-500"
                />
              </div>

              <div className="flex items-center gap-1.5 flex-wrap text-xs">
                {(
                  [
                    { id: 'all', label: isAr ? 'الكل' : 'All' },
                    { id: 'internship', label: isAr ? 'تدريبات' : 'Internships' },
                    { id: 'scholarship', label: isAr ? 'منح' : 'Grants' },
                    { id: 'social', label: isAr ? 'منشورات' : 'Social Posts' },
                    { id: 'event', label: isAr ? 'فعاليات' : 'Events' },
                    { id: 'saved', label: `${isAr ? 'المحفوظة' : 'Saved'} (${savedOppIds.length})` },
                  ] as const
                ).map((tabItem) => (
                  <button
                    key={tabItem.id}
                    type="button"
                    onClick={() => setOppFilter(tabItem.id)}
                    className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${
                      oppFilter === tabItem.id
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {tabItem.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Discipline Chips */}
            <div className="flex items-center gap-1.5 flex-wrap pt-1 border-t border-slate-100 text-[11px]">
              <span className="font-semibold text-slate-400 mr-1 rtl:ml-1">
                {isAr ? 'المجال:' : 'Field:'}
              </span>
              {(
                [
                  { id: 'all', label: isAr ? 'جميع التخصصات' : 'All Disciplines' },
                  { id: 'tech', label: isAr ? 'التكنولوجيا والبيانات' : 'Tech & Data' },
                  { id: 'business', label: isAr ? 'الإدارة والأعمال' : 'Business & Product' },
                  { id: 'research', label: isAr ? 'البحث والدراسات العليا' : 'Research & Academia' },
                  { id: 'design', label: isAr ? 'التصميم وتجربة المستخدم' : 'Design & UX' },
                ] as const
              ).map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDisciplineFilter(d.id)}
                  className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer border ${
                    disciplineFilter === d.id
                      ? 'bg-blue-50 text-blue-700 border-blue-200'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          {/* Opportunities Grid */}
          {visibleOpportunities.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-xs text-slate-500">
              {isAr ? 'لا توجد فرص مطابقة للفلتر الحالي.' : 'No opportunities match your filter.'}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {visibleOpportunities.map((op) => {
                const isSaved = savedOppIds.includes(op.id);
                const isApplied = appliedOppIds.includes(op.id);

                return (
                  <article
                    key={op.id}
                    className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap text-[11px]">
                            <span className="font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 inline-flex items-center gap-1">
                              {op.sourceType === 'LinkedIn' || op.sourceType === 'X / Social' ? (
                                <Share2 className="w-3 h-3" />
                              ) : op.category === 'scholarship' ? (
                                <Award className="w-3 h-3" />
                              ) : op.category === 'event' ? (
                                <Megaphone className="w-3 h-3" />
                              ) : (
                                <Briefcase className="w-3 h-3" />
                              )}
                              {op.sourceType}
                            </span>
                            <span className="text-slate-500 font-medium truncate">{op.source}</span>
                            <span className="text-slate-400">• {op.postedAt}</span>
                          </div>

                          <h3 className="text-sm sm:text-[15px] font-bold text-slate-900 mt-1.5 leading-snug">
                            {isAr ? op.titleAr : op.title}
                          </h3>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleSaveOpp(op.id)}
                          aria-label="Bookmark opportunity"
                          className={`p-2 rounded-xl border cursor-pointer shrink-0 transition-colors ${
                            isSaved
                              ? 'bg-amber-50 border-amber-200 text-amber-600'
                              : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-700'
                          }`}
                        >
                          <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-500' : ''}`} />
                        </button>
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed">
                        {isAr ? op.summaryAr : op.summary}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 flex-wrap pt-3 border-t border-slate-100">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-md border ${
                            op.urgent
                              ? 'bg-rose-50 text-rose-700 border-rose-200'
                              : 'bg-slate-50 text-slate-600 border-slate-200'
                          }`}
                        >
                          <Calendar className="w-3 h-3" />
                          {op.deadline}
                        </span>
                        {op.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleApplyOpp(op)}
                        className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                          isApplied
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-blue-600 hover:bg-blue-700 text-white'
                        }`}
                      >
                        {isApplied ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>{isAr ? 'تم التقديم / الفتح' : 'Applied / Opened'}</span>
                          </>
                        ) : (
                          <>
                            <span>{isAr ? 'عرض والتقديم' : 'View & Apply'}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* ON-DEMAND DRAWER: Track & Elective Recommender */}
      {showTrackDrawer && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-[2px]"
          onClick={() => setShowTrackDrawer(false)}
        >
          <div
            className="w-full max-w-2xl bg-[#f8fafc] h-full shadow-2xl border-l border-slate-200 flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 bg-white border-b border-slate-200 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2.5">
                <Compass className="w-5 h-5 text-blue-600" />
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    {isAr ? 'المسارات المهنية والمواد الاختيارية' : 'Career Track & Elective Planner'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {isAr
                      ? 'ثبّت مسارك الأساسي وأضف المواد الاختيارية لخطة التسجيل.'
                      : 'Pin your primary track and shortlist electives for next semester.'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowTrackDrawer(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {visibleTracks.map((track) => {
                const isPinned = pinnedTrack === track.id;
                return (
                  <div
                    key={track.id}
                    className={`bg-white border rounded-2xl p-4 sm:p-5 shadow-2xs space-y-3 transition-all ${
                      isPinned ? 'border-blue-400 ring-2 ring-blue-600/10' : 'border-slate-200'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-sm sm:text-base font-bold text-slate-900">
                            {isAr ? track.nameAr : track.name}
                          </h3>
                          <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                            {track.matchScore}% Match
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1">
                          {isAr ? track.reasonAr : track.reason}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setPinnedTrack(track.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer shrink-0 self-start ${
                          isPinned
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                        }`}
                      >
                        {isPinned ? (
                          <span className="inline-flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {isAr ? 'المسار الرئيسي' : 'Primary'}
                          </span>
                        ) : isAr ? (
                          'تثبيت المسار'
                        ) : (
                          'Pin Track'
                        )}
                      </button>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                        {isAr ? 'المواد الاختيارية الموصى بها:' : 'Shortlist Electives for Registration:'}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {track.electives.map((el) => {
                          const picked = shortlistedElectives.includes(el.code);
                          return (
                            <button
                              key={el.code}
                              type="button"
                              onClick={() => toggleElective(el.code)}
                              className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1.5 rounded-lg border cursor-pointer transition-colors ${
                                picked
                                  ? 'bg-blue-50 text-blue-700 border-blue-300'
                                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                              }`}
                            >
                              {picked ? (
                                <Check className="w-3 h-3" />
                              ) : (
                                <Plus className="w-3 h-3 text-slate-400" />
                              )}
                              <span className="font-mono font-bold">{el.code}</span>
                              <span>{el.title}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                        {track.skillsToBuild.join(' • ')}
                      </span>
                      <span className="text-slate-400">{track.advisorNote}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

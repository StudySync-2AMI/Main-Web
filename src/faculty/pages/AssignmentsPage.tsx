import React, { useMemo, useState } from 'react';
import {
  Plus,
  AlertTriangle,
  CheckCircle2,
  FileText,
  X,
  Clock,
  Paperclip,
  AlignLeft,
  Link2,
  UserCheck,
  Check,
  Search,
  ChevronRight,
  Award,
} from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';
import { useRole } from '../../shared/RoleContext';

type AssignmentType = 'assignment' | 'lab' | 'essay' | 'project' | 'presentation';
type SubmissionMode = 'file' | 'link' | 'text' | 'in_person';

interface RubricCriterion {
  criterion: string;
  criterionAr: string;
  max: number;
}

interface SubmissionEntry {
  id: string;
  studentName: string;
  studentId: string;
  courseCode: string;
  assignmentTitle: string;
  assignmentTitleAr: string;
  submissionMode: SubmissionMode;
  artifact: string;
  writtenText?: string;
  studentNote?: string;
  submittedAt: string;
  similarityPct: number;
  maxScore: number;
  score?: number;
  rubric: RubricCriterion[];
  rubricEarned?: number[];
  status: 'pending' | 'graded';
  feedback: string;
  gradedBy?: string;
}

const COURSE_CATALOG = [
  { code: 'HUM201', name: 'Research Methodology & Ethics' },
  { code: 'ENG204', name: 'Technical & Academic Presentations' },
  { code: 'SE301', name: 'Systems Design & Collaboration' },
  { code: 'CS301', name: 'Advanced Algorithms' },
  { code: 'CS302', name: 'Operating Systems' },
  { code: 'AI304', name: 'Applied Data & Neural Models' },
];

const INITIAL_SUBMISSIONS: SubmissionEntry[] = [
  {
    id: 'sub-1',
    studentName: 'Kareem Tarek El-Masry',
    studentId: '202401842',
    courseCode: 'CS302',
    assignmentTitle: 'Lab #3: System Calls & Trap Handling',
    assignmentTitleAr: 'معمل ٣: استدعاءات النظام ومعالجة المقاطعات',
    submissionMode: 'link',
    artifact: 'https://github.com/kareemtarek/xv6-lab3',
    studentNote: 'All 12 test cases passing.',
    submittedAt: 'Nov 28, 8:42 PM',
    similarityPct: 11,
    maxScore: 10,
    rubric: [
      { criterion: 'Implementation Correctness', criterionAr: 'صحة التطبيق', max: 6 },
      { criterion: 'Test Suite Verification', criterionAr: 'اجتياز الاختبارات', max: 4 },
    ],
    status: 'pending',
    feedback: '',
  },
  {
    id: 'sub-2',
    studentName: 'Omar Sherif Hassan',
    studentId: '202401915',
    courseCode: 'HUM201',
    assignmentTitle: 'Case Brief #2: Informed Consent & Data Privacy',
    assignmentTitleAr: 'دراسة حالة ٢: الموافقة المستنيرة وخصوصية البيانات',
    submissionMode: 'text',
    artifact: 'Written Response (612 words)',
    writtenText:
      'In evaluating the IRB dilemma regarding secondary clinical dataset reuse, participant autonomy requires explicit opt-in consent whenever re-identification risk exceeds minimal thresholds...',
    submittedAt: 'Yesterday',
    similarityPct: 64,
    maxScore: 10,
    rubric: [
      { criterion: 'Ethical Reasoning & Depth', criterionAr: 'عمق التحليل الأخلاقي', max: 5 },
      { criterion: 'Evidence & Citations', criterionAr: 'الأدلة والمراجع العلمية', max: 3 },
      { criterion: 'Clarity & Structure', criterionAr: 'وضوح الصياغة والبناء', max: 2 },
    ],
    status: 'pending',
    feedback: '',
  },
  {
    id: 'sub-3',
    studentName: 'Salma Mahmoud Ali',
    studentId: '202401788',
    courseCode: 'ENG204',
    assignmentTitle: 'Midterm Seminar: 5-Minute Literature Critique',
    assignmentTitleAr: 'عرض منتصف الفصل: نقد بحثي في ٥ دقائق',
    submissionMode: 'in_person',
    artifact: 'Ready for In-Person Check-off (Section B)',
    studentNote: 'Presenting slides on Sunday 12:30 PM.',
    submittedAt: '2 hours ago',
    similarityPct: 0,
    maxScore: 10,
    rubric: [
      { criterion: 'Critical Analysis', criterionAr: 'النقد والتحليل العلمي', max: 5 },
      { criterion: 'Delivery & Time Management', criterionAr: 'الإلقاء وإدارة الوقت', max: 3 },
      { criterion: 'Visual Slides Quality', criterionAr: 'جودة الشرائح البصرية', max: 2 },
    ],
    status: 'pending',
    feedback: '',
  },
  {
    id: 'sub-4',
    studentName: 'Kareem Tarek El-Masry',
    studentId: '202401842',
    courseCode: 'AI304',
    assignmentTitle: 'Lab #2: Image Classification & Error Analysis',
    assignmentTitleAr: 'معمل ٢: تصنيف الصور وتحليل الأخطاء',
    submissionMode: 'file',
    artifact: 'mnist_cnn_kareem.ipynb (2.4 MB)',
    submittedAt: 'Nov 15, 6:10 PM',
    similarityPct: 8,
    maxScore: 10,
    score: 9.5,
    rubric: [
      { criterion: 'Methodology & Training', criterionAr: 'المنهجية والتدريب', max: 5 },
      { criterion: 'Evaluation Metrics', criterionAr: 'مؤشرات التقييم', max: 3 },
      { criterion: 'Error Analysis Report', criterionAr: 'تقرير تحليل الأخطاء', max: 2 },
    ],
    rubricEarned: [5, 3, 1.5],
    status: 'graded',
    feedback:
      'Clean methodology and 98.7% test accuracy. Minor 0.5 pt deduction for missing the normalized confusion matrix plot.',
    gradedBy: 'Eng. Omar Sherif',
  },
];

export const AssignmentsPage: React.FC = () => {
  const { language } = useTranslation();
  const isAr = language === 'ar';
  const { role } = useRole();

  const [submissions, setSubmissions] = useState<SubmissionEntry[]>(INITIAL_SUBMISSIONS);
  const [publishedCount, setPublishedCount] = useState(5);
  const [courseFilter, setCourseFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'graded'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Create Assignment Form
  const [showCreate, setShowCreate] = useState(false);
  const [newCourse, setNewCourse] = useState('HUM201');
  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState<AssignmentType>('assignment');
  const [newModes, setNewModes] = useState<SubmissionMode[]>(['file', 'link']);
  const [newDue, setNewDue] = useState('Dec 12, 11:59 PM');
  const [newPoints, setNewPoints] = useState(10);
  const [newIsTeam, setNewIsTeam] = useState(false);
  const [newLatePolicy, setNewLatePolicy] = useState('-10% per day');
  const [newDesc, setNewDesc] = useState('');

  // Grading Drawer
  const [activeSubId, setActiveSubId] = useState<string | null>(null);
  const [rubricScores, setRubricScores] = useState<number[]>([]);
  const [feedbackDraft, setFeedbackDraft] = useState('');

  const graderName =
    role === 'ta' ? 'Eng. Sarah Nabil (TA)' : 'Prof. Dr. Ahmed Mansour';

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3200);
  };

  const toggleMode = (mode: SubmissionMode) => {
    setNewModes((prev) =>
      prev.includes(mode)
        ? prev.length > 1
          ? prev.filter((m) => m !== mode)
          : prev
        : [...prev, mode]
    );
  };

  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setPublishedCount((c) => c + 1);
    showToast(
      isAr
        ? `تم نشر "${newTitle.trim()}" (${newCourse})`
        : `Published "${newTitle.trim()}" (${newCourse})`
    );
    setNewTitle('');
    setNewDesc('');
    setShowCreate(false);
  };

  const filteredSubmissions = useMemo(() => {
    return submissions.filter((s) => {
      if (courseFilter !== 'ALL' && s.courseCode !== courseFilter) return false;
      if (statusFilter !== 'all' && s.status !== statusFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay =
          `${s.studentName} ${s.studentId} ${s.courseCode} ${s.assignmentTitle} ${s.artifact}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [submissions, courseFilter, statusFilter, searchQuery]);

  const activeSubmission = useMemo(
    () => submissions.find((s) => s.id === activeSubId) || null,
    [submissions, activeSubId]
  );

  const openGradeDrawer = (sub: SubmissionEntry) => {
    const initialRubric =
      sub.rubricEarned && sub.rubricEarned.length > 0
        ? sub.rubricEarned
        : sub.rubric.map((r) => r.max);
    setRubricScores(initialRubric);
    setFeedbackDraft(sub.feedback || '');
    setActiveSubId(sub.id);
  };

  const totalDraftScore = useMemo(() => {
    const sum = rubricScores.reduce((acc, v) => acc + (Number(v) || 0), 0);
    return Math.round(sum * 10) / 10;
  }, [rubricScores]);

  const handlePublishGrade = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSubmission) return;
    const finalScore = Math.min(activeSubmission.maxScore, Math.max(0, totalDraftScore));
    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === activeSubmission.id
          ? {
              ...s,
              score: finalScore,
              feedback: feedbackDraft.trim() || 'Well done. Meets all rubric criteria.',
              rubricEarned: rubricScores,
              status: 'graded',
              gradedBy: graderName,
            }
          : s
      )
    );
    showToast(
      isAr
        ? `تم اعتماد درجة ${activeSubmission.studentName}`
        : `Published grade (${finalScore}/${activeSubmission.maxScore}) for ${activeSubmission.studentName}`
    );
    setActiveSubId(null);
  };

  const stats = useMemo(() => {
    const pending = submissions.filter((s) => s.status === 'pending').length;
    const graded = submissions.filter((s) => s.status === 'graded').length;
    const flagged = submissions.filter((s) => s.similarityPct >= 50).length;
    return { pending, graded, flagged };
  }, [submissions]);

  const modeBadge = (mode: SubmissionMode) => {
    if (mode === 'text') return { icon: AlignLeft, label: isAr ? 'نص' : 'Written' };
    if (mode === 'link') return { icon: Link2, label: isAr ? 'رابط' : 'Link' };
    if (mode === 'in_person') return { icon: UserCheck, label: isAr ? 'حضوري' : 'In-Person' };
    return { icon: Paperclip, label: isAr ? 'ملف' : 'File' };
  };

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-[#f8fafc]">
      <div className="max-w-6xl mx-auto space-y-5">
        {toastMsg && (
          <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-lg text-xs font-semibold flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {isAr ? 'إدارة التكليفات والتقييم' : 'Coursework, Submissions & Grading'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {isAr
                ? 'نشر تكليفات جديدة ومراجعة تسليمات الطلاب (ملفات، روابط، نصوص، أو تقييم حضوري).'
                : 'Publish assignments across any discipline and grade student work with rubric breakdowns.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowCreate((v) => !v)}
            className="inline-flex items-center justify-center gap-1.5 h-10 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>{isAr ? 'نشر تكليف جديد' : 'New Assignment'}</span>
          </button>
        </div>

        {/* Summary Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                {isAr ? 'التكليفات المنشورة' : 'Published'}
              </p>
              <p className="text-xl font-extrabold text-slate-900 mt-0.5">{publishedCount}</p>
            </div>
            <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center">
              <FileText className="w-4 h-4 text-slate-600" />
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                {isAr ? 'بانتظار التقييم' : 'Needs Grading'}
              </p>
              <p className="text-xl font-extrabold text-amber-700 mt-0.5">{stats.pending}</p>
            </div>
            <div className="w-9 h-9 rounded-lg bg-amber-50 border border-amber-200/70 flex items-center justify-center">
              <Clock className="w-4 h-4 text-amber-600" />
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                {isAr ? 'تم تقييمها' : 'Graded'}
              </p>
              <p className="text-xl font-extrabold text-emerald-700 mt-0.5">{stats.graded}</p>
            </div>
            <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-200/70 flex items-center justify-center">
              <Award className="w-4 h-4 text-emerald-600" />
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                {isAr ? 'تنبيهات التشابه' : 'Similarity Flags'}
              </p>
              <p className="text-xl font-extrabold text-rose-600 mt-0.5">{stats.flagged}</p>
            </div>
            <div className="w-9 h-9 rounded-lg bg-rose-50 border border-rose-200/70 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
            </div>
          </div>
        </div>

        {/* Create Assignment Panel */}
        {showCreate && (
          <form
            onSubmit={handleCreateAssignment}
            className="bg-white border border-blue-200 rounded-2xl p-5 shadow-sm space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-sm font-extrabold text-slate-900">
                {isAr ? 'إنشاء ونشر تكليف جديد للطلاب' : 'Create & Publish Assignment'}
              </h2>
              <button
                type="button"
                onClick={() => setShowCreate(false)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {isAr ? 'المقرر' : 'Course'}
                </label>
                <select
                  value={newCourse}
                  onChange={(e) => setNewCourse(e.target.value)}
                  className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                >
                  {COURSE_CATALOG.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code} — {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {isAr ? 'النوع' : 'Type'}
                </label>
                <select
                  value={newType}
                  onChange={(e) => setNewType(e.target.value as AssignmentType)}
                  className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                >
                  <option value="assignment">Assignment</option>
                  <option value="essay">Essay / Case Study</option>
                  <option value="lab">Lab / Practical</option>
                  <option value="project">Project / Studio</option>
                  <option value="presentation">Presentation / Oral</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {isAr ? 'الدرجة العظمى' : 'Max Points'}
                </label>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={newPoints}
                  onChange={(e) => setNewPoints(Number(e.target.value))}
                  className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {isAr ? 'عنوان التكليف' : 'Assignment Title'}
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Case Analysis #3 or Lab Report #4"
                  className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {isAr ? 'الموعد النهائي' : 'Due Date'}
                </label>
                <input
                  type="text"
                  value={newDue}
                  onChange={(e) => setNewDue(e.target.value)}
                  className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
            </div>

            <div className="text-xs space-y-1.5">
              <span className="block font-bold text-slate-700">
                {isAr ? 'طرق التسليم المسموحة للطلاب:' : 'Allowed Submission Formats:'}
              </span>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: 'file', label: isAr ? 'ملف مرفق' : 'File Upload' },
                    { id: 'link', label: isAr ? 'رابط خارجي' : 'External Link' },
                    { id: 'text', label: isAr ? 'إجابة نصية' : 'Written Text' },
                    { id: 'in_person', label: isAr ? 'تقييم حضوري' : 'In-Person Check-off' },
                  ] as const
                ).map((m) => {
                  const active = newModes.includes(m.id);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => toggleMode(m.id)}
                      className={`px-3 py-1.5 rounded-lg border font-semibold cursor-pointer ${
                        active
                          ? 'bg-blue-50 text-blue-700 border-blue-300'
                          : 'bg-slate-50 text-slate-600 border-slate-200'
                      }`}
                    >
                      {m.label}
                    </button>
                  );
                })}
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 font-semibold text-slate-700 cursor-pointer ml-auto">
                  <input
                    type="checkbox"
                    checked={newIsTeam}
                    onChange={(e) => setNewIsTeam(e.target.checked)}
                    className="rounded border-slate-300 text-blue-600"
                  />
                  <span>{isAr ? 'تسليم جماعي (فريق)' : 'Team / Group Work'}</span>
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="sm:col-span-2">
                <textarea
                  rows={2}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder={isAr ? 'تعليمات التكليف للطلاب...' : 'Instructions and expectations for students...'}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl resize-none focus:outline-none focus:bg-white focus:border-blue-500"
                />
              </div>
              <div className="flex flex-col justify-between gap-2">
                <input
                  type="text"
                  value={newLatePolicy}
                  onChange={(e) => setNewLatePolicy(e.target.value)}
                  placeholder="Late policy"
                  className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl"
                />
                <button
                  type="submit"
                  className="h-9 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold cursor-pointer"
                >
                  {isAr ? 'نشر للطلاب الآن' : 'Publish Assignment'}
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Filters */}
        <div className="bg-white border border-slate-200 rounded-2xl p-3.5 flex flex-col md:flex-row gap-3 md:items-center justify-between shadow-2xs">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isAr ? 'ابحث باسم الطالب أو التكليف...' : 'Search student, ID, course, or artifact...'
              }
              className="w-full h-9 pl-9 pr-3 rtl:pr-9 rtl:pl-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white focus:border-blue-500"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap text-xs">
            <select
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
              className="h-9 font-semibold bg-slate-50 border border-slate-200 rounded-xl px-3 text-slate-800"
            >
              <option value="ALL">{isAr ? 'كل المقررات' : 'All Courses'}</option>
              {COURSE_CATALOG.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code}
                </option>
              ))}
            </select>

            {(
              [
                { id: 'all', label: isAr ? 'الكل' : 'All' },
                { id: 'pending', label: isAr ? 'بانتظار التقييم' : 'Needs Grading' },
                { id: 'graded', label: isAr ? 'تم التقييم' : 'Graded' },
              ] as const
            ).map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setStatusFilter(st.id)}
                className={`h-9 px-3 rounded-xl font-semibold cursor-pointer ${
                  statusFilter === st.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        {/* Submissions List */}
        <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100 overflow-hidden shadow-2xs">
          {filteredSubmissions.map((sub) => {
            const highSim = sub.similarityPct >= 50;
            const mode = modeBadge(sub.submissionMode);
            const ModeIcon = mode.icon;

            return (
              <div
                key={sub.id}
                onClick={() => openGradeDrawer(sub)}
                className="p-4 sm:p-5 hover:bg-slate-50/80 transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] font-mono font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded border border-blue-200">
                      {sub.courseCode}
                    </span>
                    <span className="text-sm font-bold text-slate-900">{sub.studentName}</span>
                    <span className="text-xs font-mono text-slate-400">#{sub.studentId}</span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                      <ModeIcon className="w-3 h-3" />
                      {mode.label}
                    </span>
                  </div>

                  <p className="text-xs font-medium text-slate-700">
                    {isAr ? sub.assignmentTitleAr : sub.assignmentTitle}
                  </p>
                  <p className="text-[11px] text-slate-500 font-mono truncate">
                    {sub.artifact} • {sub.submittedAt}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  {sub.submissionMode !== 'in_person' && (
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                        highSim
                          ? 'bg-rose-50 text-rose-700 border-rose-200'
                          : 'bg-slate-50 text-slate-600 border-slate-200'
                      }`}
                    >
                      {highSim && <AlertTriangle className="w-3.5 h-3.5" />}
                      <span>{sub.similarityPct}% Similarity</span>
                    </span>
                  )}

                  {sub.status === 'graded' ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>
                        {sub.score} / {sub.maxScore}
                      </span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-bold">
                      <span>{isAr ? 'مراجعة وتقييم' : 'Grade'}</span>
                      <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* INSPECT & GRADE DRAWER */}
      {activeSubmission && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-[2px]"
          onClick={() => setActiveSubId(null)}
        >
          <div
            className="w-full max-w-xl bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 border-b border-slate-200 flex items-start justify-between gap-3 bg-slate-50/70">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono font-bold bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded">
                    {activeSubmission.courseCode}
                  </span>
                  <span className="text-xs font-mono text-slate-500">
                    #{activeSubmission.studentId}
                  </span>
                </div>
                <h2 className="text-lg font-extrabold text-slate-900 mt-1">
                  {activeSubmission.studentName}
                </h2>
                <p className="text-xs text-slate-500">
                  {isAr ? activeSubmission.assignmentTitleAr : activeSubmission.assignmentTitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveSubId(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePublishGrade} className="flex-1 overflow-y-auto p-5 space-y-5">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700">
                    {isAr ? 'العمل المُسلّم' : 'Submitted Work'}
                  </span>
                  <span className="text-slate-500">{activeSubmission.submittedAt}</span>
                </div>
                <p className="text-xs font-mono font-semibold text-blue-700 break-all">
                  {activeSubmission.artifact}
                </p>
                {activeSubmission.writtenText && (
                  <div className="p-3 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 whitespace-pre-wrap leading-relaxed">
                    {activeSubmission.writtenText}
                  </div>
                )}
                {activeSubmission.studentNote && (
                  <p className="text-xs text-slate-600 italic">
                    Student note: “{activeSubmission.studentNote}”
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {isAr ? 'التقييم حسب المعايير' : 'Rubric Grading'}
                  </h3>
                  <span className="text-sm font-extrabold text-blue-700">
                    {totalDraftScore} / {activeSubmission.maxScore} pts
                  </span>
                </div>
                <div className="border border-slate-200 rounded-xl divide-y divide-slate-100">
                  {activeSubmission.rubric.map((r, idx) => (
                    <div
                      key={idx}
                      className="p-3 flex items-center justify-between gap-3 text-xs"
                    >
                      <span className="font-semibold text-slate-800">
                        {isAr ? r.criterionAr : r.criterion}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <input
                          type="number"
                          step="0.5"
                          min={0}
                          max={r.max}
                          value={rubricScores[idx] ?? 0}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            setRubricScores((prev) => {
                              const next = [...prev];
                              next[idx] = val;
                              return next;
                            });
                          }}
                          className="w-16 h-8 px-2 text-center font-mono font-bold bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                        />
                        <span className="font-mono text-slate-500">/ {r.max}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                  {isAr ? 'ملاحظات للطالب' : 'Feedback to Student'}
                </label>
                <textarea
                  rows={4}
                  value={feedbackDraft}
                  onChange={(e) => setFeedbackDraft(e.target.value)}
                  placeholder={
                    isAr
                      ? 'اكتب ملاحظات واضحة حول نقاط القوة والتحسين...'
                      : 'Write constructive feedback on strengths and areas to improve...'
                  }
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs leading-relaxed focus:outline-none focus:bg-white focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {isAr
                    ? `اعتماد الدرجة (${totalDraftScore}/${activeSubmission.maxScore}) كـ ${graderName}`
                    : `Publish Grade (${totalDraftScore}/${activeSubmission.maxScore}) as ${graderName}`}
                </span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

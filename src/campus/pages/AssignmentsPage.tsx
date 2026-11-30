import React, { useMemo, useState } from 'react';
import {
  Upload,
  CheckCircle2,
  Clock,
  Link2,
  FolderKanban,
  FileCheck2,
  Search,
  AlertCircle,
  FileText,
  Download,
  X,
  Users,
  User,
  Paperclip,
  RotateCcw,
  ChevronRight,
  Calendar,
  Award,
  Check,
  Sparkles,
  AlignLeft,
  UserCheck,
} from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';

type AssignmentStatus = 'pending' | 'overdue' | 'submitted' | 'graded';
type AssignmentType = 'assignment' | 'lab' | 'essay' | 'project' | 'presentation';
type SubmissionMode = 'file' | 'link' | 'text' | 'in_person';

interface RubricItem {
  criterion: string;
  criterionAr: string;
  max: number;
  earned?: number;
}

interface AttachmentFile {
  name: string;
  size: string;
}

interface AssignmentItem {
  id: string;
  courseCode: string;
  courseName: string;
  type: AssignmentType;
  allowedModes: SubmissionMode[];
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  dueDate: string;
  dueTag: string;
  dueTagAr: string;
  maxPoints: number;
  status: AssignmentStatus;
  taName: string;
  isTeam?: boolean;
  teamLabel?: string;
  latePolicy: string;
  latePolicyAr: string;
  attachments: AttachmentFile[];
  rubric: RubricItem[];
  score?: number;
  feedback?: string;
  gradedBy?: string;
  submissionRef?: string;
  submissionMode?: SubmissionMode;
  writtenText?: string;
  submittedAt?: string;
  studentNote?: string;
}

const INITIAL_ASSIGNMENTS: AssignmentItem[] = [
  {
    id: 'as-1',
    courseCode: 'HUM201',
    courseName: 'Research Methodology & Ethics',
    type: 'essay',
    allowedModes: ['text', 'file'],
    title: 'Case Brief #2: Informed Consent & Data Privacy',
    titleAr: 'دراسة حالة ٢: الموافقة المستنيرة وخصوصية البيانات',
    description:
      'Analyze an institutional review board (IRB) ethics dilemma (500–800 words). Discuss participant autonomy, risk mitigation, and cite at least two peer-reviewed guidelines.',
    descriptionAr:
      'تحليل معضلة أخلاقية في لجان مراجعة الأبحاث (٥٠٠–٨٠٠ كلمة) مع مناقشة استقلالية المشاركين وتقليل المخاطر.',
    dueDate: 'Today, 11:59 PM',
    dueTag: 'Due in 14h',
    dueTagAr: 'متبقي ١٤ ساعة',
    maxPoints: 10,
    status: 'pending',
    taName: 'Eng. Sarah Nabil',
    latePolicy: '-10% per day (max 2 days)',
    latePolicyAr: 'خصم ١٠٪ يومياً (بحد أقصى يومان)',
    attachments: [
      { name: 'IRB_Case_Study_Prompt.pdf', size: '310 KB' },
      { name: 'APA_Citation_QuickGuide.pdf', size: '185 KB' },
    ],
    rubric: [
      { criterion: 'Ethical Reasoning & Depth', criterionAr: 'عمق التحليل الأخلاقي', max: 5 },
      { criterion: 'Evidence & Citations', criterionAr: 'الأدلة والمراجع العلمية', max: 3 },
      { criterion: 'Clarity & Structure', criterionAr: 'وضوح الصياغة والبناء', max: 2 },
    ],
  },
  {
    id: 'as-2',
    courseCode: 'SE301',
    courseName: 'Systems Design & Collaboration',
    type: 'project',
    allowedModes: ['file', 'link'],
    title: 'Sprint #2: Stakeholder Workflows & Architecture',
    titleAr: 'المرحلة ٢: مسارات العمل والمعمارية العامة',
    description:
      'Deliver your team workflow diagrams and specification document (PDF, Figma, Drive, or repository link) covering user roles, approvals, and edge cases.',
    descriptionAr:
      'تسليم مخططات مسار العمل ووثيقة المواصفات (PDF أو Figma أو Drive أو رابط مستودع) شاملة الأدوار والاعتمادات.',
    dueDate: 'Yesterday, 11:59 PM',
    dueTag: '1 day overdue',
    dueTagAr: 'متأخر يوم واحد',
    maxPoints: 15,
    status: 'overdue',
    taName: 'Eng. Omar Sherif',
    isTeam: true,
    teamLabel: 'Team #4 (3 members)',
    latePolicy: 'Late submission open (-1 pt/day)',
    latePolicyAr: 'التسليم المتأخر متاح (-١ درجة/يوم)',
    attachments: [{ name: 'Sprint2_Evaluation_Checklist.pdf', size: '280 KB' }],
    rubric: [
      { criterion: 'Workflow Completeness', criterionAr: 'اكتمال مسارات العمل', max: 7 },
      { criterion: 'Clarity of Diagrams', criterionAr: 'وضوح المخططات', max: 5 },
      { criterion: 'Edge Cases & Exceptions', criterionAr: 'تغطية الحالات الاستثنائية', max: 3 },
    ],
  },
  {
    id: 'as-3',
    courseCode: 'ENG204',
    courseName: 'Technical & Academic Presentations',
    type: 'presentation',
    allowedModes: ['in_person', 'link', 'file'],
    title: 'Midterm Seminar: 5-Minute Literature Critique',
    titleAr: 'عرض منتصف الفصل: نقد بحثي في ٥ دقائق',
    description:
      'Present a 5-minute critique of a published paper in your major during section hours. Upload your slide deck or mark ready for in-person evaluation.',
    descriptionAr:
      'تقديم عرض مدته ٥ دقائق لنقد ورقة بحثية في تخصصك خلال السكشن. ارفع الشرائح أو أكد الجاهزية للتقييم الحضوري.',
    dueDate: 'Dec 04, 2:00 PM',
    dueTag: 'Due in 4 days',
    dueTagAr: 'متبقي ٤ أيام',
    maxPoints: 10,
    status: 'pending',
    taName: 'Eng. Sarah Nabil',
    latePolicy: 'In-person slot required',
    latePolicyAr: 'يتطلب الحضور في الموعد المحدد',
    attachments: [{ name: 'Seminar_Rubric_Slides_Template.pptx', size: '640 KB' }],
    rubric: [
      { criterion: 'Critical Analysis', criterionAr: 'النقد والتحليل العلمي', max: 5 },
      { criterion: 'Delivery & Time Management', criterionAr: 'الإلقاء وإدارة الوقت', max: 3 },
      { criterion: 'Visual Slides Quality', criterionAr: 'جودة الشرائح البصرية', max: 2 },
    ],
  },
  {
    id: 'as-4',
    courseCode: 'CS302',
    courseName: 'Operating Systems',
    type: 'lab',
    allowedModes: ['link', 'file'],
    title: 'Lab #3: System Calls & Trap Handling',
    titleAr: 'معمل ٣: استدعاءات النظام ومعالجة المقاطعات',
    description:
      'Implement two custom syscalls in the lab kernel and verify them against the provided test suite.',
    descriptionAr:
      'تطبيق استدعاءي نظام مخصصين في نواة المعمل والتحقق منهما عبر حزمة الاختبارات.',
    dueDate: 'Dec 03, 11:59 PM',
    dueTag: 'Submitted',
    dueTagAr: 'تم التسليم',
    maxPoints: 10,
    status: 'submitted',
    taName: 'Eng. Sarah Nabil',
    latePolicy: 'Hard deadline',
    latePolicyAr: 'موعد نهائي صارم',
    attachments: [{ name: 'Lab3_Instructions.pdf', size: '190 KB' }],
    rubric: [
      { criterion: 'Implementation Correctness', criterionAr: 'صحة التطبيق', max: 6 },
      { criterion: 'Test Suite Verification', criterionAr: 'اجتياز الاختبارات', max: 4 },
    ],
    submissionRef: 'https://github.com/kareemtarek/xv6-lab3',
    submissionMode: 'link',
    submittedAt: 'Nov 28, 8:42 PM',
    studentNote: 'All 12 test cases passing.',
  },
  {
    id: 'as-5',
    courseCode: 'AI304',
    courseName: 'Applied Data & Neural Models',
    type: 'lab',
    allowedModes: ['file', 'link'],
    title: 'Lab #2: Image Classification & Error Analysis',
    titleAr: 'معمل ٢: تصنيف الصور وتحليل الأخطاء',
    description:
      'Train and evaluate a classification model, submit your notebook/report along with confusion matrix diagnostics.',
    descriptionAr:
      'تدريب وتقييم نموذج تصنيف وتسليم التقرير مع مصفوفة الالتباس وتحليل الأخطاء.',
    dueDate: 'Nov 15, 11:59 PM',
    dueTag: 'Completed',
    dueTagAr: 'مكتمل',
    maxPoints: 10,
    status: 'graded',
    taName: 'Eng. Omar Sherif',
    gradedBy: 'Eng. Omar Sherif',
    latePolicy: 'Hard deadline',
    latePolicyAr: 'موعد نهائي صارم',
    attachments: [{ name: 'Lab2_Dataset_Guide.pdf', size: '245 KB' }],
    rubric: [
      { criterion: 'Methodology & Training', criterionAr: 'المنهجية والتدريب', max: 5, earned: 5 },
      { criterion: 'Evaluation Metrics', criterionAr: 'مؤشرات التقييم', max: 3, earned: 3 },
      { criterion: 'Error Analysis Report', criterionAr: 'تقرير تحليل الأخطاء', max: 2, earned: 1.5 },
    ],
    score: 9.5,
    feedback:
      'Clean methodology and 98.7% test accuracy. Minor 0.5 pt deduction for missing the normalized confusion matrix plot.',
    submissionRef: 'mnist_cnn_kareem.ipynb (2.4 MB)',
    submissionMode: 'file',
    submittedAt: 'Nov 15, 6:10 PM',
  },
];

interface GpMilestone {
  id: string;
  title: string;
  titleAr: string;
  due: string;
  status: 'approved' | 'in_progress' | 'upcoming';
  note: string;
  noteAr: string;
  deliverable?: string;
}

const INITIAL_GP_MILESTONES: GpMilestone[] = [
  {
    id: 'gp1',
    title: 'Proposal Abstract & Problem Statement',
    titleAr: 'الملخص البحثي وتحديد المشكلة',
    due: 'Oct 30',
    status: 'approved',
    note: 'Approved by Prof. Dr. Ahmed Mansour • Score: 10/10',
    noteAr: 'معتمد من أ.د. أحمد منصور • الدرجة: ١٠/١٠',
    deliverable: 'GP_Proposal_Team4_v2.pdf',
  },
  {
    id: 'gp2',
    title: 'Methodology, Architecture & Evidence Plan',
    titleAr: 'المنهجية والمعمارية وخطة التنفيذ',
    due: 'Nov 30',
    status: 'in_progress',
    note: 'Review scheduled Sun 12:15 PM (Room C-204)',
    noteAr: 'المناقشة يوم الأحد ١٢:١٥ ظهراً (قاعة C-204)',
  },
  {
    id: 'gp3',
    title: 'Final Deliverable & Committee Defense',
    titleAr: 'المخرج النهائي ومناقشة اللجنة',
    due: 'Dec 22',
    status: 'upcoming',
    note: 'Mid-year defense with evaluation committee',
    noteAr: 'مناقشة منتصف العام أمام اللجنة',
  },
];

export const AssignmentsPage: React.FC = () => {
  const { language } = useTranslation();
  const isAr = language === 'ar';

  const [tab, setTab] = useState<'assignments' | 'gp'>('assignments');
  const [assignments, setAssignments] = useState<AssignmentItem[]>(INITIAL_ASSIGNMENTS);
  const [gpMilestones, setGpMilestones] = useState<GpMilestone[]>(INITIAL_GP_MILESTONES);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [courseFilter, setCourseFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<'all' | 'todo' | 'submitted' | 'graded'>('all');

  // Detail & Submission Drawer
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [submissionMode, setSubmissionMode] = useState<SubmissionMode>('file');
  const [linkInput, setLinkInput] = useState('');
  const [selectedFileName, setSelectedFileName] = useState('');
  const [writtenText, setWrittenText] = useState('');
  const [studentNote, setStudentNote] = useState('');
  const [isEditingSubmission, setIsEditingSubmission] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // GP Deliverable quick submit
  const [gpDeliverableInput, setGpDeliverableInput] = useState('');

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const courses = useMemo(
    () => Array.from(new Set(assignments.map((a) => a.courseCode))),
    [assignments]
  );

  const stats = useMemo(() => {
    const todo = assignments.filter(
      (a) => a.status === 'pending' || a.status === 'overdue'
    ).length;
    const overdue = assignments.filter((a) => a.status === 'overdue').length;
    const submitted = assignments.filter((a) => a.status === 'submitted').length;
    const graded = assignments.filter((a) => a.status === 'graded' && a.score !== undefined);
    const avgPct =
      graded.length > 0
        ? Math.round(
            (graded.reduce((acc, a) => acc + (a.score || 0) / a.maxPoints, 0) / graded.length) *
              100
          )
        : 0;
    return { todo, overdue, submitted, avgPct };
  }, [assignments]);

  const filteredAssignments = useMemo(() => {
    return assignments.filter((a) => {
      if (courseFilter !== 'ALL' && a.courseCode !== courseFilter) return false;
      if (statusFilter === 'todo' && a.status !== 'pending' && a.status !== 'overdue') return false;
      if (statusFilter === 'submitted' && a.status !== 'submitted') return false;
      if (statusFilter === 'graded' && a.status !== 'graded') return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay =
          `${a.courseCode} ${a.courseName} ${a.title} ${a.titleAr} ${a.taName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [assignments, courseFilter, statusFilter, searchQuery]);

  const selectedAssignment = useMemo(
    () => assignments.find((a) => a.id === selectedId) || null,
    [assignments, selectedId]
  );

  const openDrawer = (item: AssignmentItem) => {
    setSelectedId(item.id);
    const defaultMode = item.submissionMode || item.allowedModes[0] || 'file';
    setSubmissionMode(defaultMode);
    setLinkInput(item.submissionMode === 'link' && item.submissionRef ? item.submissionRef : '');
    setSelectedFileName(
      item.submissionMode === 'file' && item.submissionRef ? item.submissionRef : ''
    );
    setWrittenText(item.writtenText || '');
    setStudentNote(item.studentNote || '');
    setIsEditingSubmission(item.status === 'pending' || item.status === 'overdue');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeKb = file.size / 1024;
    const formattedSize =
      sizeKb >= 1024
        ? `${(sizeKb / 1024).toFixed(1)} MB`
        : `${Math.max(1, Math.round(sizeKb))} KB`;
    setSelectedFileName(`${file.name} (${formattedSize})`);
  };

  const canSubmitCurrentMode = () => {
    if (submissionMode === 'file') return Boolean(selectedFileName.trim());
    if (submissionMode === 'link') return Boolean(linkInput.trim());
    if (submissionMode === 'text') return writtenText.trim().length >= 10;
    return true;
  };

  const handleConfirmSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAssignment || !canSubmitCurrentMode()) return;

    let artifact = '';
    if (submissionMode === 'file') artifact = selectedFileName.trim();
    else if (submissionMode === 'link') artifact = linkInput.trim();
    else if (submissionMode === 'text')
      artifact = isAr
        ? 'إجابة نصية مباشرة'
        : `Written Response (${writtenText.trim().split(/\s+/).length} words)`;
    else artifact = isAr ? 'جاهز للتقييم الحضوري' : 'Ready for In-Person Check-off';

    const nowLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setAssignments((prev) =>
      prev.map((a) =>
        a.id === selectedAssignment.id
          ? {
              ...a,
              status: 'submitted',
              submissionRef: artifact,
              submissionMode,
              writtenText: submissionMode === 'text' ? writtenText.trim() : undefined,
              studentNote: studentNote.trim() || undefined,
              submittedAt: `Today, ${nowLabel}`,
              dueTag: 'Submitted',
              dueTagAr: 'تم التسليم',
            }
          : a
      )
    );

    setIsEditingSubmission(false);
    showToast(
      isAr
        ? `تم تسليم "${selectedAssignment.courseCode}" بنجاح`
        : `Submitted ${selectedAssignment.courseCode} work successfully`
    );
  };

  const handleGpDeliverableSubmit = (e: React.FormEvent, milestoneId: string) => {
    e.preventDefault();
    if (!gpDeliverableInput.trim()) return;
    setGpMilestones((prev) =>
      prev.map((m) =>
        m.id === milestoneId
          ? {
              ...m,
              deliverable: gpDeliverableInput.trim(),
              note: 'Deliverable uploaded — awaiting supervisor review',
              noteAr: 'تم رفع الملف — في انتظار مراجعة المشرف',
            }
          : m
      )
    );
    setGpDeliverableInput('');
    showToast(isAr ? 'تم تحديث ملف المرحلة' : 'Milestone deliverable updated');
  };

  const getStatusBadge = (item: AssignmentItem) => {
    if (item.status === 'graded') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>
            {item.score} / {item.maxPoints}
          </span>
        </span>
      );
    }
    if (item.status === 'submitted') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 text-xs font-semibold">
          <FileCheck2 className="w-3.5 h-3.5" />
          <span>{isAr ? 'تم التسليم' : 'Submitted'}</span>
        </span>
      );
    }
    if (item.status === 'overdue') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold">
          <AlertCircle className="w-3.5 h-3.5" />
          <span>{isAr ? item.dueTagAr : item.dueTag}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 text-xs font-semibold">
        <Clock className="w-3.5 h-3.5" />
        <span>{isAr ? item.dueTagAr : item.dueTag}</span>
      </span>
    );
  };

  const modeMeta: Record<
    SubmissionMode,
    { label: string; labelAr: string; icon: React.ComponentType<{ className?: string }> }
  > = {
    file: { label: 'File Upload', labelAr: 'رفع ملف', icon: Upload },
    link: { label: 'External Link', labelAr: 'رابط خارجي', icon: Link2 },
    text: { label: 'Written Response', labelAr: 'إجابة نصية', icon: AlignLeft },
    in_person: { label: 'In-Person Check-off', labelAr: 'تقييم حضوري', icon: UserCheck },
  };

  const approvedGpCount = gpMilestones.filter((m) => m.status === 'approved').length;
  const gpProgressPct = Math.round((approvedGpCount / gpMilestones.length) * 100);

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-[#f8fafc]">
      <div className="max-w-6xl mx-auto space-y-5">
        {toastMsg && (
          <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-lg text-xs font-semibold flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* Header & View Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {isAr ? 'التكليفات والأعمال الفصلية والمشروع' : 'Assignments, Practicals & GP Tracker'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {isAr
                ? 'تسليم الأبحاث، التقارير، العروض، والمعامل عبر جميع التخصصات مع متابعة التقييم مباشرة.'
                : 'Submit papers, presentations, lab work, or in-person check-offs and track grades live.'}
            </p>
          </div>

          <div className="inline-flex p-1 bg-slate-200/75 rounded-xl text-xs font-semibold border border-slate-200 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setTab('assignments')}
              className={`px-3.5 py-2 rounded-lg transition-all cursor-pointer ${
                tab === 'assignments'
                  ? 'bg-white text-slate-900 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isAr ? 'التكليفات والأنشطة' : 'Coursework & Labs'}
            </button>
            <button
              type="button"
              onClick={() => setTab('gp')}
              className={`px-3.5 py-2 rounded-lg transition-all cursor-pointer ${
                tab === 'gp'
                  ? 'bg-white text-slate-900 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isAr ? 'مشروع التخرج' : 'GP Milestones'}
            </button>
          </div>
        </div>

        {tab === 'assignments' ? (
          <>
            {/* Compact KPI Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    {isAr ? 'مطلوب تسليمه' : 'To Do'}
                  </p>
                  <p className="text-xl font-extrabold text-slate-900 mt-0.5">{stats.todo}</p>
                </div>
                <div className="w-9 h-9 rounded-lg bg-amber-50 border border-amber-200/70 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-amber-600" />
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    {isAr ? 'متأخر' : 'Overdue'}
                  </p>
                  <p
                    className={`text-xl font-extrabold mt-0.5 ${
                      stats.overdue > 0 ? 'text-rose-600' : 'text-slate-900'
                    }`}
                  >
                    {stats.overdue}
                  </p>
                </div>
                <div className="w-9 h-9 rounded-lg bg-rose-50 border border-rose-200/70 flex items-center justify-center">
                  <AlertCircle className="w-4 h-4 text-rose-600" />
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    {isAr ? 'قيد المراجعة' : 'Awaiting Grade'}
                  </p>
                  <p className="text-xl font-extrabold text-slate-900 mt-0.5">{stats.submitted}</p>
                </div>
                <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-200/70 flex items-center justify-center">
                  <FileCheck2 className="w-4 h-4 text-blue-600" />
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    {isAr ? 'متوسط التقييم' : 'Graded Avg'}
                  </p>
                  <p className="text-xl font-extrabold text-emerald-700 mt-0.5">{stats.avgPct}%</p>
                </div>
                <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-200/70 flex items-center justify-center">
                  <Award className="w-4 h-4 text-emerald-600" />
                </div>
              </div>
            </div>

            {/* Filter & Search Toolbar */}
            <div className="bg-white border border-slate-200 rounded-2xl p-3.5 space-y-3 shadow-2xs">
              <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      isAr
                        ? 'ابحث باسم التكليف، المادة، أو المشرف...'
                        : 'Search by title, course code, or TA...'
                    }
                    className="w-full h-9 pl-9 pr-3 rtl:pr-9 rtl:pl-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-500"
                  />
                </div>

                <div className="flex items-center gap-1.5 flex-wrap text-xs">
                  {(
                    [
                      { id: 'all', label: isAr ? 'الكل' : 'All' },
                      { id: 'todo', label: isAr ? 'المطلوب' : 'To Do' },
                      { id: 'submitted', label: isAr ? 'المُسلّم' : 'Submitted' },
                      { id: 'graded', label: isAr ? 'المُقيّم' : 'Graded' },
                    ] as const
                  ).map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setStatusFilter(st.id)}
                      className={`px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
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

              <div className="flex items-center gap-1.5 flex-wrap pt-1 border-t border-slate-100">
                <span className="text-[11px] font-semibold text-slate-400 mr-1 rtl:ml-1">
                  {isAr ? 'المقرر:' : 'Course:'}
                </span>
                <button
                  type="button"
                  onClick={() => setCourseFilter('ALL')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-bold cursor-pointer border ${
                    courseFilter === 'ALL'
                      ? 'bg-blue-50 text-blue-700 border-blue-200'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {isAr ? 'جميع المقررات' : 'All Courses'}
                </button>
                {courses.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setCourseFilter(code)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-bold cursor-pointer border ${
                      courseFilter === code
                        ? 'bg-blue-50 text-blue-700 border-blue-200'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>

            {/* Assignments List */}
            {filteredAssignments.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-2">
                <p className="text-sm font-bold text-slate-800">
                  {isAr ? 'لا توجد تكليفات مطابقة للبحث' : 'No matching assignments'}
                </p>
                <p className="text-xs text-slate-500">
                  {isAr
                    ? 'جرّب تغيير الفلتر أو مسح نص البحث.'
                    : 'Try clearing your search or switching the status filter.'}
                </p>
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100 overflow-hidden shadow-2xs">
                {filteredAssignments.map((item) => {
                  const isActionable = item.status === 'pending' || item.status === 'overdue';
                  return (
                    <div
                      key={item.id}
                      onClick={() => openDrawer(item)}
                      className="p-4 sm:p-5 hover:bg-slate-50/80 transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                    >
                      <div className="min-w-0 space-y-1.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[11px] font-mono font-bold bg-blue-50 text-blue-700 border border-blue-200/80 px-2 py-0.5 rounded-md">
                            {item.courseCode}
                          </span>
                          <span className="text-[11px] font-semibold uppercase tracking-wide bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">
                            {item.type}
                          </span>
                          {item.isTeam ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-violet-50 text-violet-700 border border-violet-200/80 px-2 py-0.5 rounded-md">
                              <Users className="w-3 h-3" />
                              {item.teamLabel}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                              <User className="w-3 h-3" />
                              {isAr ? 'فردي' : 'Individual'}
                            </span>
                          )}
                        </div>

                        <h3 className="text-sm sm:text-[15px] font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                          {isAr ? item.titleAr : item.title}
                        </h3>

                        <div className="flex items-center gap-3 flex-wrap text-xs text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-slate-400" />
                            {item.dueDate}
                          </span>
                          <span>•</span>
                          <span>{item.maxPoints} pts</span>
                          <span>•</span>
                          <span>{item.taName}</span>
                          {item.submissionRef && (
                            <>
                              <span className="hidden sm:inline">•</span>
                              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                                <Paperclip className="w-3 h-3 text-slate-400" />
                                <span className="truncate max-w-[180px]">{item.submissionRef}</span>
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-2.5 shrink-0">
                        {getStatusBadge(item)}

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openDrawer(item);
                          }}
                          className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                            isActionable
                              ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-2xs'
                              : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                          }`}
                        >
                          {isActionable ? (
                            <>
                              <Upload className="w-3.5 h-3.5" />
                              <span>{isAr ? 'تسليم' : 'Submit'}</span>
                            </>
                          ) : (
                            <>
                              <span>{isAr ? 'التفاصيل' : 'Inspect'}</span>
                              <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        ) : (
          /* GRADUATION PROJECT MILESTONES TAB */
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-2xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
                    <FolderKanban className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[11px] font-mono font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                        GP400
                      </span>
                      <span className="text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full">
                        {isAr ? 'نشط' : 'Active Track'}
                      </span>
                    </div>
                    <h2 className="text-base sm:text-lg font-extrabold text-slate-900 mt-1">
                      Autonomous Campus Logistics & Smart Routing Study
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {isAr
                        ? 'المشرف: أ.د. أحمد منصور • الفريق: ٤ طلاب'
                        : 'Supervisor: Prof. Dr. Ahmed Mansour • Team #4 (Kareem, Youssef, Salma, Omar)'}
                    </p>
                  </div>
                </div>

                <div className="min-w-[160px] space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-600">{isAr ? 'نسبة الإنجاز' : 'Completion'}</span>
                    <span className="text-blue-700">{gpProgressPct}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full transition-all"
                      style={{ width: `${gpProgressPct}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                {gpMilestones.map((m, idx) => (
                  <div
                    key={m.id}
                    className={`p-4 rounded-xl border transition-colors ${
                      m.status === 'in_progress'
                        ? 'bg-blue-50/40 border-blue-200'
                        : 'bg-slate-50/60 border-slate-200/80'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
                            m.status === 'approved'
                              ? 'bg-emerald-600 text-white'
                              : m.status === 'in_progress'
                                ? 'bg-blue-600 text-white'
                                : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {m.status === 'approved' ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                        </span>
                        <h3 className="text-sm font-bold text-slate-900">
                          {isAr ? m.titleAr : m.title}
                        </h3>
                      </div>

                      <span
                        className={`self-start sm:self-center text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                          m.status === 'approved'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : m.status === 'in_progress'
                              ? 'bg-blue-50 text-blue-700 border-blue-200'
                              : 'bg-white text-slate-600 border-slate-200'
                        }`}
                      >
                        {m.status === 'approved'
                          ? isAr
                            ? 'معتمد'
                            : 'Approved'
                          : m.status === 'in_progress'
                            ? isAr
                              ? 'قيد التنفيذ'
                              : 'In Progress'
                            : isAr
                              ? 'قادم'
                              : 'Upcoming'}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 mt-1.5 pl-8 rtl:pr-8 rtl:pl-0">
                      Due: <strong className="text-slate-700">{m.due}</strong> •{' '}
                      {isAr ? m.noteAr : m.note}
                    </p>

                    {m.deliverable && (
                      <div className="mt-2.5 ml-8 rtl:mr-8 rtl:ml-0 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-mono text-slate-700">
                        <FileText className="w-3.5 h-3.5 text-blue-600" />
                        <span>{m.deliverable}</span>
                      </div>
                    )}

                    {m.status === 'in_progress' && (
                      <form
                        onSubmit={(e) => handleGpDeliverableSubmit(e, m.id)}
                        className="mt-3 ml-8 rtl:mr-8 rtl:ml-0 flex flex-col sm:flex-row gap-2"
                      >
                        <input
                          type="text"
                          value={gpDeliverableInput}
                          onChange={(e) => setGpDeliverableInput(e.target.value)}
                          placeholder={
                            isAr
                              ? 'أضف رابط المستند أو اسم ملف التسليم...'
                              : 'Attach Drive/Docs URL or filename (e.g. Methodology_Draft_v1.pdf)'
                          }
                          className="flex-1 h-9 px-3 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-blue-500"
                        />
                        <button
                          type="submit"
                          className="h-9 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold cursor-pointer shrink-0"
                        >
                          {isAr ? 'رفع التسليم' : 'Upload Deliverable'}
                        </button>
                      </form>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* SLIDE-OVER DETAIL & SUBMISSION DRAWER */}
      {selectedAssignment && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-[2px]"
          onClick={() => setSelectedId(null)}
        >
          <div
            className="w-full max-w-xl bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="p-5 border-b border-slate-200 flex items-start justify-between gap-3 shrink-0 bg-slate-50/70">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[11px] font-mono font-bold bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded">
                    {selectedAssignment.courseCode}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    {selectedAssignment.courseName}
                  </span>
                </div>
                <h2 className="text-lg font-extrabold text-slate-900 mt-1.5 leading-snug">
                  {isAr ? selectedAssignment.titleAr : selectedAssignment.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Close drawer"
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                  <span className="text-slate-500 block">{isAr ? 'الموعد النهائي' : 'Deadline'}</span>
                  <span className="font-bold text-slate-900 mt-0.5 block">
                    {selectedAssignment.dueDate}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                  <span className="text-slate-500 block">{isAr ? 'سياسة التأخير' : 'Late Policy'}</span>
                  <span className="font-bold text-slate-900 mt-0.5 block">
                    {isAr ? selectedAssignment.latePolicyAr : selectedAssignment.latePolicy}
                  </span>
                </div>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {isAr ? 'التعليمات' : 'Instructions'}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {isAr ? selectedAssignment.descriptionAr : selectedAssignment.description}
                </p>
              </div>

              {selectedAssignment.attachments.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {isAr ? 'ملفات ومراجع مساعدة' : 'Materials & Templates'}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedAssignment.attachments.map((att) => (
                      <button
                        key={att.name}
                        type="button"
                        onClick={() =>
                          showToast(
                            isAr ? `جاري تنزيل ${att.name}` : `Downloading ${att.name}...`
                          )
                        }
                        className="p-2.5 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50/40 flex items-center justify-between gap-2 text-left rtl:text-right cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <FileText className="w-4 h-4 text-blue-600 shrink-0" />
                          <div className="min-w-0">
                            <span className="text-xs font-semibold text-slate-800 block truncate">
                              {att.name}
                            </span>
                            <span className="text-[10px] text-slate-400">{att.size}</span>
                          </div>
                        </div>
                        <Download className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Grading Rubric */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {isAr ? 'معايير التقييم' : 'Grading Rubric'}
                  </h3>
                  <span className="text-xs font-bold text-slate-700">
                    {selectedAssignment.score !== undefined
                      ? `${selectedAssignment.score} / ${selectedAssignment.maxPoints} pts`
                      : `${selectedAssignment.maxPoints} pts total`}
                  </span>
                </div>
                <div className="border border-slate-200 rounded-xl divide-y divide-slate-100 overflow-hidden">
                  {selectedAssignment.rubric.map((r, i) => (
                    <div
                      key={i}
                      className="px-3.5 py-2.5 flex items-center justify-between text-xs bg-white"
                    >
                      <span className="font-medium text-slate-700">
                        {isAr ? r.criterionAr : r.criterion}
                      </span>
                      <span className="font-mono font-bold text-slate-900">
                        {r.earned !== undefined ? `${r.earned} / ${r.max}` : `${r.max} pts`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Feedback when graded */}
              {selectedAssignment.feedback && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>
                      {isAr
                        ? `ملاحظات ${selectedAssignment.gradedBy || selectedAssignment.taName}`
                        : `Feedback from ${selectedAssignment.gradedBy || selectedAssignment.taName}`}
                    </span>
                  </div>
                  <p className="text-xs text-emerald-900 leading-relaxed">
                    {selectedAssignment.feedback}
                  </p>
                </div>
              )}

              {/* Submission Section */}
              <div className="pt-2 border-t border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {isAr ? 'تسليم العمل' : 'Your Submission'}
                  </h3>
                  {selectedAssignment.status === 'submitted' && !isEditingSubmission && (
                    <button
                      type="button"
                      onClick={() => setIsEditingSubmission(true)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{isAr ? 'تعديل / إعادة التسليم' : 'Resubmit'}</span>
                    </button>
                  )}
                </div>

                {selectedAssignment.submissionRef && !isEditingSubmission ? (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <Paperclip className="w-4 h-4 text-blue-600 shrink-0" />
                        <span className="text-xs font-mono font-semibold text-slate-900 truncate">
                          {selectedAssignment.submissionRef}
                        </span>
                      </div>
                      {selectedAssignment.submittedAt && (
                        <span className="text-[11px] text-slate-500 shrink-0">
                          {selectedAssignment.submittedAt}
                        </span>
                      )}
                    </div>
                    {selectedAssignment.writtenText && (
                      <p className="text-xs text-slate-700 bg-white p-3 rounded-lg border border-slate-200 whitespace-pre-wrap">
                        {selectedAssignment.writtenText}
                      </p>
                    )}
                    {selectedAssignment.studentNote && (
                      <p className="text-xs text-slate-600 italic">
                        “{selectedAssignment.studentNote}”
                      </p>
                    )}
                  </div>
                ) : selectedAssignment.status !== 'graded' ? (
                  <form onSubmit={handleConfirmSubmit} className="space-y-3">
                    {selectedAssignment.allowedModes.length > 1 && (
                      <div
                        className="grid gap-1 p-1 bg-slate-100 rounded-xl text-xs font-semibold"
                        style={{
                          gridTemplateColumns: `repeat(${selectedAssignment.allowedModes.length}, minmax(0, 1fr))`,
                        }}
                      >
                        {selectedAssignment.allowedModes.map((mode) => {
                          const meta = modeMeta[mode];
                          const Icon = meta.icon;
                          return (
                            <button
                              key={mode}
                              type="button"
                              onClick={() => setSubmissionMode(mode)}
                              className={`py-2 px-2 rounded-lg flex items-center justify-center gap-1.5 cursor-pointer ${
                                submissionMode === mode
                                  ? 'bg-white text-slate-900 shadow-2xs font-bold'
                                  : 'text-slate-600'
                              }`}
                            >
                              <Icon className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">{isAr ? meta.labelAr : meta.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {submissionMode === 'file' && (
                      <label className="block border-2 border-dashed border-slate-300 hover:border-blue-400 rounded-xl p-5 text-center cursor-pointer bg-slate-50/70 hover:bg-blue-50/30 transition-colors">
                        <input type="file" onChange={handleFileChange} className="sr-only" />
                        <Upload className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                        <p className="text-xs font-bold text-slate-800">
                          {selectedFileName
                            ? selectedFileName
                            : isAr
                              ? 'اضغط لاختيار ملف (PDF, DOCX, PPTX, XLSX, ZIP...)'
                              : 'Click to attach any file (PDF, DOCX, PPTX, CAD, ZIP...)'}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-1">
                          {isAr ? 'الحد الأقصى 50 ميجابايت' : 'Max file size 50 MB'}
                        </p>
                      </label>
                    )}

                    {submissionMode === 'link' && (
                      <input
                        type="url"
                        required
                        value={linkInput}
                        onChange={(e) => setLinkInput(e.target.value)}
                        placeholder={
                          isAr
                            ? 'https://drive.google.com/... أو رابط Figma / GitHub / YouTube'
                            : 'https://drive.google.com/... (Drive, Figma, Canva, GitHub, Video)'
                        }
                        className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono focus:outline-none focus:bg-white focus:border-blue-500"
                      />
                    )}

                    {submissionMode === 'text' && (
                      <textarea
                        rows={5}
                        required
                        value={writtenText}
                        onChange={(e) => setWrittenText(e.target.value)}
                        placeholder={
                          isAr
                            ? 'اكتب إجابتك أو مقالك هنا مباشرة (على الأقل ١٠ أحرف)...'
                            : 'Write your essay, case brief, or structured response directly here (min 10 chars)...'
                        }
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs leading-relaxed focus:outline-none focus:bg-white focus:border-blue-500"
                      />
                    )}

                    {submissionMode === 'in_person' && (
                      <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-blue-900 space-y-1">
                        <p className="font-bold">
                          {isAr ? 'تأكيد الجاهزية للتقييم الحضوري' : 'In-Person / Practical Check-off'}
                        </p>
                        <p className="text-blue-800">
                          {isAr
                            ? 'سيتم إشعار المعيد/الدكتور بجاهزيتك للعرض أو التقييم العملي خلال موعد السكشن.'
                            : 'Confirm readiness to notify your TA/Professor for your live presentation, bench check, or clinical/studio evaluation.'}
                        </p>
                      </div>
                    )}

                    <textarea
                      rows={2}
                      value={studentNote}
                      onChange={(e) => setStudentNote(e.target.value)}
                      placeholder={
                        isAr
                          ? 'ملاحظة اختيارية للمعيد أو الدكتور...'
                          : 'Optional note for your TA / Professor (references, team roles, section slot)...'
                      }
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white focus:border-blue-500 resize-none"
                    />

                    <div className="flex items-center gap-2">
                      {isEditingSubmission && selectedAssignment.status === 'submitted' && (
                        <button
                          type="button"
                          onClick={() => setIsEditingSubmission(false)}
                          className="h-10 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold cursor-pointer"
                        >
                          {isAr ? 'إلغاء' : 'Cancel'}
                        </button>
                      )}
                      <button
                        type="submit"
                        disabled={!canSubmitCurrentMode()}
                        className="flex-1 h-10 px-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>
                          {selectedAssignment.status === 'submitted'
                            ? isAr
                              ? 'تحديث التسليم'
                              : 'Update Submission'
                            : isAr
                              ? 'تأكيد التسليم'
                              : 'Submit Work'}
                        </span>
                      </button>
                    </div>
                  </form>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

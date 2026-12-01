import { AssignmentType, CourseTeam, SubmissionMode } from '../../../shared/types/core';

export type AssignmentStatus = 'pending' | 'overdue' | 'submitted' | 'graded';

export interface RubricItem {
  criterion: string;
  criterionAr: string;
  max: number;
  earned?: number;
}

export interface AttachmentFile {
  name: string;
  size: string;
}

export interface AssignmentItem {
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
  teamRequired?: boolean;
  minTeamSize?: number;
  maxTeamSize?: number;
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

export interface GpMilestone {
  id: string;
  title: string;
  titleAr: string;
  due: string;
  status: 'approved' | 'in_progress' | 'upcoming';
  note: string;
  noteAr: string;
  deliverable?: string;
}

export const INITIAL_ASSIGNMENTS: AssignmentItem[] = [
  {
    id: 'as-1',
    courseCode: 'HUM201',
    courseName: 'Research Methodology & Ethics',
    type: 'essay',
    allowedModes: ['text', 'file'],
    title: 'Case Brief #2: Informed Consent & Data Privacy',
    titleAr: 'دراسة حالة ٢: الموافقة المستنيرة وخصوصية البيانات',
    description:
      'Analyze the IRB ethical dilemma in the attached case study (800–1,200 words). You may write directly in the editor or upload a formatted PDF/DOCX.',
    descriptionAr:
      'تحليل الإشكالية الأخلاقية في دراسة الحالة المرفقة (٨٠٠–١٢٠٠ كلمة). يمكنك الكتابة مباشرة أو رفع ملف PDF/DOCX.',
    dueDate: 'Tomorrow, 11:59 PM',
    dueTag: 'Due Tomorrow',
    dueTagAr: 'التسليم غداً',
    maxPoints: 10,
    status: 'pending',
    taName: 'Eng. Sarah Nabil',
    latePolicy: 'Hard deadline',
    latePolicyAr: 'موعد نهائي صارم',
    attachments: [{ name: 'IRB_Case_Study_2026.pdf', size: '410 KB' }],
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
    teamRequired: true,
    minTeamSize: 2,
    maxTeamSize: 4,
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
  {
    id: 'as-6',
    courseCode: 'CS302',
    courseName: 'Operating Systems & Concurrency',
    type: 'project',
    allowedModes: ['file', 'link'],
    title: 'Team Project: Distributed Raft Key-Value Store',
    titleAr: 'مشروع جماعي: مخزن بيانات موزع بخوارزمية Raft',
    description:
      'Mandatory team project (2–3 students). Form or join a CS302 team before submitting your repository link or archive. One submission counts for all team members.',
    descriptionAr:
      'مشروع جماعي إلزامي (٢–٣ طلاب). يجب إنشاء فريق أو الانضمام لفريق في CS302 قبل تسليم رابط المشروع. تسليم واحد يُحتسب لجميع الأعضاء.',
    dueDate: 'Dec 14, 11:59 PM',
    dueTag: 'Team Required',
    dueTagAr: 'فريق إلزامي',
    maxPoints: 20,
    status: 'pending',
    taName: 'Eng. Sarah Nabil',
    isTeam: true,
    teamRequired: true,
    minTeamSize: 2,
    maxTeamSize: 3,
    teamLabel: 'Team Required (2–3)',
    latePolicy: 'Hard deadline',
    latePolicyAr: 'موعد نهائي صارم',
    attachments: [{ name: 'CS302_Raft_Spec.pdf', size: '310 KB' }],
    rubric: [
      { criterion: 'Leader Election & Log Replication', criterionAr: 'انتخاب القائد وتكرار السجل', max: 10 },
      { criterion: 'Fault Tolerance & Tests', criterionAr: 'تحمل الأعطال والاختبارات', max: 6 },
      { criterion: 'Design Report', criterionAr: 'تقرير التصميم', max: 4 },
    ],
  },
];

export const INITIAL_TEAMS: CourseTeam[] = [
  {
    id: 'team-se301-4',
    courseCode: 'SE301',
    name: 'Team #4',
    inviteCode: 'SE301-T4',
    members: ['Kareem Tarek (You)', 'Omar Sherif', 'Salma Hassan'],
    isLocked: true,
  },
];

export const INITIAL_GP_MILESTONES: GpMilestone[] = [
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


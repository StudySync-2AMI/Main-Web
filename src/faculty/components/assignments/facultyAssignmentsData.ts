import { SubmissionMode } from '../../../shared/types/core';
import { CourseTeamRecord, UnassignedStudent } from './FacultyTeamsTab';

export interface RubricCriterion {
  criterion: string;
  criterionAr: string;
  max: number;
}

export interface SubmissionEntry {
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
  teamName?: string;
  memberNames?: string[];
  submittedByName?: string;
}

export const INITIAL_FACULTY_TEAMS: CourseTeamRecord[] = [
  {
    id: 'ft-1',
    courseCode: 'SE301',
    name: 'Team #4',
    inviteCode: 'SE301-T4',
    maxSize: 4,
    isLocked: true,
    members: [
      { id: 'u1', name: 'Kareem Tarek', studentId: '20230142' },
      { id: 'u2', name: 'Omar Sherif', studentId: '20230188' },
      { id: 'u3', name: 'Salma Hassan', studentId: '20230210' },
    ],
  },
  {
    id: 'ft-2',
    courseCode: 'CS302',
    name: 'Raft Builders',
    inviteCode: 'CS302-R1',
    maxSize: 3,
    isLocked: false,
    members: [
      { id: 'u4', name: 'Nourhan Adel', studentId: '20230076' },
      { id: 'u5', name: 'Youssef Samir', studentId: '20230115' },
    ],
  },
];

export const INITIAL_UNASSIGNED: UnassignedStudent[] = [
  { id: 'un-1', name: 'Kareem Tarek', studentId: '20230142', courseCode: 'CS302' },
  { id: 'un-2', name: 'Mariam Mostafa', studentId: '20230299', courseCode: 'CS302' },
  { id: 'un-3', name: 'Ali Mahmoud', studentId: '20230314', courseCode: 'CS302' },
  { id: 'un-4', name: 'Hana Khaled', studentId: '20230195', courseCode: 'SE301' },
];

export const COURSE_CATALOG = [
  { code: 'HUM201', name: 'Research Methodology & Ethics' },
  { code: 'ENG204', name: 'Technical & Academic Presentations' },
  { code: 'SE301', name: 'Systems Design & Collaboration' },
  { code: 'CS301', name: 'Advanced Algorithms' },
  { code: 'CS302', name: 'Operating Systems' },
  { code: 'AI304', name: 'Applied Data & Neural Models' },
];

export const INITIAL_SUBMISSIONS: SubmissionEntry[] = [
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
  {
    id: 'sub-5',
    studentName: 'Team #4 (Kareem, Omar, Salma)',
    studentId: 'SE301-T4',
    teamName: 'Team #4',
    memberNames: ['Kareem Tarek', 'Omar Sherif', 'Salma Hassan'],
    submittedByName: 'Kareem Tarek',
    courseCode: 'SE301',
    assignmentTitle: 'Sprint #2: Stakeholder Workflows & Architecture',
    assignmentTitleAr: 'المرحلة ٢: مسارات العمل والمعمارية العامة',
    submissionMode: 'link',
    artifact: 'https://figma.com/file/se301-team4-workflows',
    studentNote: 'Submitted on behalf of Team #4. All 3 members contributed to diagrams.',
    submittedAt: '1 hour ago',
    similarityPct: 6,
    maxScore: 15,
    rubric: [
      { criterion: 'Workflow Completeness', criterionAr: 'اكتمال مسارات العمل', max: 7 },
      { criterion: 'Clarity of Diagrams', criterionAr: 'وضوح المخططات', max: 5 },
      { criterion: 'Edge Cases & Exceptions', criterionAr: 'تغطية الحالات الاستثنائية', max: 3 },
    ],
    status: 'pending',
    feedback: '',
  },
];


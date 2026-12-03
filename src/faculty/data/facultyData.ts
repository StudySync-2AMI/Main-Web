import {
  FacultyProfile,
  FacultyCourse,
  StudentRosterEntry,
  GradeAppealRequest,
  FacultyMaterial,
  FacultyChannel,
  FacultyChannelMessage,
  AdvisingRequest,
  FacultyForumItem,
} from '../types/faculty';

export const mockFacultyProfile: FacultyProfile = {
  id: 'fac-dr-01',
  name: 'Prof. Dr. Ahmed Mansour',
  nameAr: 'أ.د. أحمد منصور',
  title: 'Professor & Head of Algorithms Lab',
  titleAr: 'أستاذ دكتور ورئيس معمل الخوارزميات',
  department: 'Computer Science Department',
  departmentAr: 'قسم علوم الحاسب',
  faculty: 'Faculty of Computers & Artificial Intelligence (FCAI)',
  email: 'ahmed.mansour@univ.edu.eg',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
  officeLocation: 'Faculty Building B, 3rd Floor, Room 304',
  officeHours: 'Sundays & Tuesdays: 12:00 PM - 2:00 PM',
  bio: 'Professor of Computer Science specializing in algorithm design, computational complexity, and graph theory. Academic advisor for Level 3 CS cohort.',
  specializations: ['Algorithm Design', 'Dynamic Programming', 'Graph Theory', 'Complexity'],
  teachingAssistants: [
    {
      id: 'usr-ta-01',
      name: 'Eng. Sarah Nabil',
      nameAr: 'م. سارة نبيل',
      email: 'sarah.nabil@univ.edu.eg',
      courses: ['CS301', 'CS302'],
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
    },
    {
      id: 'usr-ta-02',
      name: 'Eng. Omar Sherif',
      nameAr: 'م. عمر شريف',
      email: 'omar.sherif@univ.edu.eg',
      courses: ['AI304'],
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80',
    },
  ],
};

export const mockFacultyCourses: FacultyCourse[] = [
  {
    code: 'CS301',
    title: 'Advanced Algorithms',
    titleAr: 'خوارزميات متقدمة',
    sectionCount: 4,
    enrolledStudents: 260,
    creditHours: 3,
    channelId: 'ch-cs301',
    schedule: [
      { day: 'Sunday', time: '09:00 - 11:00', hall: 'Auditorium 2 (مدرج 2)', type: 'lecture' },
      { day: 'Monday', time: '13:00 - 15:00', hall: 'Lab 4B (معمل 4ب)', type: 'lab' },
    ],
  },
  {
    code: 'CS302',
    title: 'Operating Systems',
    titleAr: 'نظم التشغيل',
    sectionCount: 4,
    enrolledStudents: 245,
    creditHours: 3,
    channelId: 'ch-cs302',
    schedule: [
      { day: 'Monday', time: '10:00 - 12:00', hall: 'Hall 301 (قاعة 301)', type: 'lecture' },
    ],
  },
  {
    code: 'AI304',
    title: 'Deep Learning & Neural Nets',
    titleAr: 'التعلم العميق والشبكات العصبية',
    sectionCount: 3,
    enrolledStudents: 198,
    creditHours: 3,
    channelId: 'ch-ai304',
    schedule: [
      { day: 'Sunday', time: '12:00 - 14:00', hall: 'Hall 105 (قاعة 105)', type: 'lecture' },
      { day: 'Tuesday', time: '10:00 - 12:00', hall: 'Lab 3 (معمل 3)', type: 'lab' },
    ],
  },
];

export const mockStudentRoster: StudentRosterEntry[] = [
  {
    studentId: '202401842',
    name: 'Kareem Tarek El-Masry',
    nameAr: 'كريم طارق المصري',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    courseCode: 'CS301',
    sectionGroup: 'Sec 1',
    lecturesTotal: 12,
    lecturesAttended: 11,
    sectionsTotal: 12,
    sectionsAttended: 11,
    totalSessions: 24,
    attendedSessions: 22,
    absentSessions: 2,
    presentToday: true,
    quizScore: 9,
    midtermScore: 18,
    labScore: 9,
    gpa: 3.68,
  },
  {
    studentId: '202401915',
    name: 'Omar Sherif Hassan',
    nameAr: 'عمر شريف حسن',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80',
    courseCode: 'CS301',
    sectionGroup: 'Sec 1',
    lecturesTotal: 12,
    lecturesAttended: 10,
    sectionsTotal: 12,
    sectionsAttended: 9,
    totalSessions: 24,
    attendedSessions: 19,
    absentSessions: 5,
    presentToday: true,
    quizScore: 8,
    midtermScore: 16,
    labScore: 8,
    gpa: 3.42,
  },
  {
    studentId: '202402011',
    name: 'Nour El-Din Adel',
    nameAr: 'نور الدين عادل',
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=150&q=80',
    courseCode: 'CS301',
    sectionGroup: 'Sec 2',
    lecturesTotal: 12,
    lecturesAttended: 9,
    sectionsTotal: 12,
    sectionsAttended: 8,
    totalSessions: 24,
    attendedSessions: 17,
    absentSessions: 7, // >25% -> Debarred risk
    presentToday: false,
    quizScore: 7,
    midtermScore: 13,
    labScore: 8,
    gpa: 2.75,
  },
  {
    studentId: '202401842',
    name: 'Kareem Tarek El-Masry',
    nameAr: 'كريم طارق المصري',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    courseCode: 'CS302',
    sectionGroup: 'Sec 1',
    lecturesTotal: 12,
    lecturesAttended: 10,
    sectionsTotal: 12,
    sectionsAttended: 10,
    totalSessions: 24,
    attendedSessions: 20,
    absentSessions: 4, // 16.6% -> First warning
    presentToday: true,
    quizScore: 8,
    midtermScore: 17,
    labScore: 9,
    gpa: 3.68,
  },
  {
    studentId: '202402011',
    name: 'Nour El-Din Adel',
    nameAr: 'نور الدين عادل',
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=150&q=80',
    courseCode: 'CS302',
    sectionGroup: 'Sec 2',
    lecturesTotal: 12,
    lecturesAttended: 11,
    sectionsTotal: 12,
    sectionsAttended: 10,
    totalSessions: 24,
    attendedSessions: 21,
    absentSessions: 3,
    presentToday: true,
    quizScore: 9,
    midtermScore: 18,
    labScore: 10,
    gpa: 2.75,
  },
];

export const mockGradeAppeals: GradeAppealRequest[] = [
  {
    id: 'app-1',
    studentId: '202401842',
    studentName: 'Kareem Tarek El-Masry',
    studentNameAr: 'كريم طارق المصري',
    courseCode: 'CS301',
    assessment: 'Midterm Exam (Question 3 - DP Recurrence)',
    currentScore: '18 / 20',
    receiptCode: 'FWR-88412091',
    feePaidEgp: 100,
    reason: 'Question 3b alternative bottom-up matrix indexing was marked -2 despite producing identical optimal substructure.',
    submittedAt: '2 hours ago',
    status: 'pending',
  },
  {
    id: 'app-2',
    studentId: '202401915',
    studentName: 'Omar Sherif Hassan',
    studentNameAr: 'عمر شريف حسن',
    courseCode: 'CS302',
    assessment: 'Lab #2 xv6 Context Switch',
    currentScore: '7 / 10',
    receiptCode: 'FWR-88411904',
    feePaidEgp: 100,
    reason: 'Makefile passed all 4 test cases on TA cluster; deduction appears to be from early draft submission.',
    submittedAt: 'Yesterday',
    status: 'pending',
  },
];

export const mockFacultyMaterials: FacultyMaterial[] = [
  {
    id: 'mat-01',
    courseCode: 'CS301',
    title: 'Lec 07: Dynamic Programming & 2D Memoization',
    type: 'lecture',
    fileSize: '4.8 MB',
    fileType: 'pdf',
    uploadDate: '2026-11-16',
    downloads: 342,
    publishedToCampusHub: true,
  },
  {
    id: 'mat-02',
    courseCode: 'CS301',
    title: 'Lab 04: Graph Algorithms BFS/DFS & Dijkstra in C++',
    type: 'lab',
    fileSize: '1.2 MB',
    fileType: 'zip',
    uploadDate: '2026-11-12',
    downloads: 280,
    publishedToCampusHub: true,
  },
  {
    id: 'mat-05',
    courseCode: 'CS302',
    title: 'xv6 Unix Kernel System Call Implementation Guide',
    type: 'lab',
    fileSize: '3.6 MB',
    fileType: 'pdf',
    uploadDate: '2026-11-10',
    downloads: 310,
    publishedToCampusHub: true,
  },
];

export const mockFacultyChannels: FacultyChannel[] = [
  {
    id: 'ch-announcements',
    name: 'General Campus Announcements',
    nameAr: 'إعلانات الكلية الرسمية',
    isBroadcastOnly: true,
    threadsLocked: false,
    memberCount: 3420,
  },
  {
    id: 'ch-cs301',
    name: 'CS301: Advanced Algorithms',
    nameAr: 'خوارزميات متقدمة',
    courseCode: 'CS301',
    isBroadcastOnly: false,
    threadsLocked: false,
    memberCount: 260,
  },
  {
    id: 'ch-cs302',
    name: 'CS302: Operating Systems',
    nameAr: 'نظم التشغيل',
    courseCode: 'CS302',
    isBroadcastOnly: false,
    threadsLocked: false,
    memberCount: 245,
  },
];

export const mockFacultyMessages: Record<string, FacultyChannelMessage[]> = {
  'ch-announcements': [
    {
      id: 'ma1',
      channelId: 'ch-announcements',
      senderName: 'Prof. Dr. Ahmed Mansour',
      senderRole: 'doctor',
      avatar: mockFacultyProfile.avatar,
      content: 'OFFICIAL NOTICE: Final Fall 2026 Examination Seating Numbers and Hall Allocations have been uploaded to the SIS Portal. Print your Exam Clearance Slip before December 15th.',
      timestamp: 'Today at 08:30 AM',
      pinned: true,
      replies: [
        {
          id: 'tr1',
          senderName: 'Omar Sherif',
          senderRole: 'student',
          content: 'Does this apply to students who registered during the late drop/add period as well?',
          timestamp: 'Today at 08:45 AM',
        },
        {
          id: 'tr2',
          senderName: 'Eng. Sarah Nabil',
          senderRole: 'ta',
          content: 'Yes Omar, all late registrants have their seating records synchronized in the SIS Portal.',
          timestamp: 'Today at 08:52 AM',
        },
      ],
    },
  ],
  'ch-cs301': [
    {
      id: 'm1',
      channelId: 'ch-cs301',
      senderName: 'Prof. Dr. Ahmed Mansour',
      senderRole: 'doctor',
      avatar: mockFacultyProfile.avatar,
      content: 'Good morning everyone. I have just uploaded Lecture 7 slides on Dynamic Programming & LCS to Campus Hub. Please review the matrix recurrence before Wednesday lab.',
      timestamp: 'Today at 09:15 AM',
      pinned: true,
      replies: [
        {
          id: 'tr_cs1',
          senderName: 'Omar Sherif',
          senderRole: 'student',
          content: 'Dr. Ahmed, will the recurrence equation be provided on the formula sheet?',
          timestamp: 'Today at 09:30 AM',
        },
      ],
    },
  ],
  'ch-cs302': [
    {
      id: 'mos1',
      channelId: 'ch-cs302',
      senderName: 'Eng. Sarah Nabil',
      senderRole: 'ta',
      avatar: mockFacultyProfile.teachingAssistants[0].avatar,
      content: 'Lab #3 xv6 traps skeleton is up. Make sure you test with `make qemu-nox` before pushing.',
      timestamp: 'Yesterday',
      replies: [],
    },
  ],
};

export const mockAdvisingRequests: AdvisingRequest[] = [
  {
    id: 'adv-1',
    studentId: '202401842',
    studentName: 'Kareem Tarek El-Masry',
    studentNameAr: 'كريم طارق المصري',
    level: 3,
    gpa: 3.68,
    requestedCredits: 18,
    maxAllowedCredits: 19,
    requestedCourses: ['CS303', 'AI305', 'SE304', 'IS306', 'HU301', 'CS308'],
    note: 'GPA > 3.00 allows up to 19 credit hours. All prerequisites passed.',
    status: 'pending',
  },
  {
    id: 'adv-2',
    studentId: '202402011',
    studentName: 'Nour El-Din Adel',
    studentNameAr: 'نور الدين عادل',
    level: 3,
    gpa: 1.92,
    requestedCredits: 15,
    maxAllowedCredits: 12,
    requestedCourses: ['CS303', 'CS304', 'SE304', 'IS306', 'HU301'],
    note: 'Warning: GPA < 2.00 caps load at 12 credit hours per university bylaws.',
    status: 'flagged',
  },
];

export const mockFacultyForumItems: FacultyForumItem[] = [
  {
    id: 'fq-1',
    courseCode: 'CS301',
    studentName: 'Kareem Tarek',
    title: 'Difference between 0/1 Knapsack 1D backward loop vs Unbounded forward loop?',
    content: 'Why does iterating capacity w from W down to weight[i] prevent reusing the same item twice?',
    upvotes: 34,
    isVerified: true,
    officialAnswer: 'Iterating backwards ensures dp[w - weight[i]] still holds the value from row i-1 rather than the updated row i.',
    createdAt: '3 hours ago',
  },
  {
    id: 'fq-2',
    courseCode: 'CS302',
    studentName: 'Nour El-Din',
    title: 'xv6 trapframe vs context struct in swtch.S',
    content: 'When a timer interrupt fires, which registers are saved in trapframe vs swtch context?',
    upvotes: 19,
    isVerified: false,
    createdAt: '5 hours ago',
  },
];


// --- Extracted Component & Page Mock Data ---

export interface FacultyNotificationItem {
  id: string;
  titleKey: string;
  time: string;
  unread: boolean;
  to: string;
}

export const INITIAL_FACULTY_NOTIFS: FacultyNotificationItem[] = [
  {
    id: 'pn1',
    titleKey: 'ui.faculty_components_common_NotificationBell.notif_pn1',
    time: '20m ago',
    unread: true,
    to: '/faculty/grading',
  },
  {
    id: 'pn2',
    titleKey: 'ui.faculty_components_common_NotificationBell.notif_pn2',
    time: '1h ago',
    unread: true,
    to: '/faculty/attendance',
  },
  {
    id: 'pn3',
    titleKey: 'ui.faculty_components_common_NotificationBell.notif_pn3',
    time: '3h ago',
    unread: false,
    to: '/faculty/office-hours',
  },
];

export type FacultyInquiryCategory = 'paperwork' | 'registration' | 'tuition' | 'exams';

export interface FacultyOfficialInquiry {
  id: string;
  category: FacultyInquiryCategory;
  studentName: string;
  studentId: string;
  title: string;
  question: string;
  askedAt: string;
  status: 'pending' | 'answered';
  officialReply?: string;
  officialRole?: string;
}

export const INITIAL_FACULTY_OFFICIAL_INQUIRIES: FacultyOfficialInquiry[] = [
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

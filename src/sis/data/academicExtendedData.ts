import { 
  CourseAttendance, 
  YearWorkCourseGrade, 
  ExamSeatSchedule, 
  DepartmentChoice,
  AiAdvisorMessage 
} from '../types/academicDetails';

export const mockAttendanceRecords: CourseAttendance[] = [
  {
    courseCode: 'CS301',
    courseName: 'Advanced Algorithms & Complexity',
    totalLectures: 14,
    attendedLectures: 12,
    missedLectures: 2,
    absencePercentage: 14.3,
    warningStatus: 'safe',
    lastAttended: '2026-11-16',
  },
  {
    courseCode: 'CS302',
    courseName: 'Operating Systems & Concurrency',
    totalLectures: 14,
    attendedLectures: 11,
    missedLectures: 3,
    absencePercentage: 21.4,
    warningStatus: 'warning1', // Over 15% but under 25%
    lastAttended: '2026-11-14',
  },
  {
    courseCode: 'AI304',
    courseName: 'Deep Learning & Neural Networks',
    totalLectures: 14,
    attendedLectures: 14,
    missedLectures: 0,
    absencePercentage: 0.0,
    warningStatus: 'safe',
    lastAttended: '2026-11-17',
  },
  {
    courseCode: 'IS305',
    courseName: 'Distributed Cloud Database Systems',
    totalLectures: 14,
    attendedLectures: 10,
    missedLectures: 4,
    absencePercentage: 28.5,
    warningStatus: 'warning2', // Warning 2 / Near Denied
    lastAttended: '2026-11-11',
  },
  {
    courseCode: 'SE303',
    courseName: 'Software Architecture & Design Patterns',
    totalLectures: 14,
    attendedLectures: 13,
    missedLectures: 1,
    absencePercentage: 7.1,
    warningStatus: 'safe',
    lastAttended: '2026-11-15',
  },
];

export const mockYearWorkGrades: YearWorkCourseGrade[] = [
  {
    courseCode: 'CS301',
    courseName: 'Advanced Algorithms & Complexity',
    midtermMark: 18.5,
    practicalMark: 9.5,
    quizzesMark: 9.0,
    attendanceMark: 10.0,
    totalYearWork: 47.0,
    finalExamTotal: 50.0,
    status: 'Published',
  },
  {
    courseCode: 'CS302',
    courseName: 'Operating Systems & Concurrency',
    midtermMark: 16.0,
    practicalMark: 8.5,
    quizzesMark: 8.0,
    attendanceMark: 8.5,
    totalYearWork: 41.0,
    finalExamTotal: 50.0,
    status: 'Published',
  },
  {
    courseCode: 'AI304',
    courseName: 'Deep Learning & Neural Networks',
    midtermMark: 19.5,
    practicalMark: 10.0,
    quizzesMark: 9.5,
    attendanceMark: 10.0,
    totalYearWork: 49.0,
    finalExamTotal: 50.0,
    status: 'Published',
  },
  {
    courseCode: 'IS305',
    courseName: 'Distributed Cloud Database Systems',
    midtermMark: 14.0,
    practicalMark: 7.0,
    quizzesMark: 7.5,
    attendanceMark: 7.0,
    totalYearWork: 35.5,
    finalExamTotal: 50.0,
    status: 'Under Review',
    hasActiveGrievance: true,
  },
  {
    courseCode: 'SE303',
    courseName: 'Software Architecture & Design Patterns',
    midtermMark: 17.0,
    practicalMark: 9.0,
    quizzesMark: 8.5,
    attendanceMark: 9.5,
    totalYearWork: 44.0,
    finalExamTotal: 50.0,
    status: 'Published',
  },
];

export const mockFinalExamSchedule: ExamSeatSchedule[] = [
  {
    courseCode: 'CS301',
    courseName: 'Advanced Algorithms & Complexity',
    examDate: '2027-01-10',
    examTime: '09:00 AM - 12:00 PM',
    hall: 'مدرج 2 - مبنى أ (Auditorium 2, Building A)',
    floor: 'الطابق الأرضي',
    seatNumber: '4082',
    row: 'الصف الخامس (مقعد 14)',
    invigilatorDoctor: 'Prof. Dr. Ahmed Mansour',
  },
  {
    courseCode: 'CS302',
    courseName: 'Operating Systems & Concurrency',
    examDate: '2027-01-14',
    examTime: '09:00 AM - 12:00 PM',
    hall: 'مدرج 1 - مبنى أ (Auditorium 1, Building A)',
    floor: 'الطابق الأرضي',
    seatNumber: '4082',
    row: 'الصف الثاني (مقعد 08)',
    invigilatorDoctor: 'Dr. Khaled Radwan',
  },
  {
    courseCode: 'AI304',
    courseName: 'Deep Learning & Neural Networks',
    examDate: '2027-01-18',
    examTime: '01:00 PM - 04:00 PM',
    hall: 'مدرج 301 - مبنى ب (Hall 301, Building B)',
    floor: 'الطابق الثالث',
    seatNumber: '4082',
    row: 'الصف الرابع (مقعد 21)',
    invigilatorDoctor: 'Dr. Mona El-Sayed',
  },
  {
    courseCode: 'IS305',
    courseName: 'Distributed Cloud Database Systems',
    examDate: '2027-01-22',
    examTime: '09:00 AM - 12:00 PM',
    hall: 'صالة الامتحانات المركزية (Central Exam Hall 2)',
    floor: 'الطابق الأول',
    seatNumber: '4082',
    row: 'القطاع ج (مقعد 55)',
    invigilatorDoctor: 'Dr. Tarek Youssef',
  },
  {
    courseCode: 'SE303',
    courseName: 'Software Architecture & Design Patterns',
    examDate: '2027-01-26',
    examTime: '09:00 AM - 12:00 PM',
    hall: 'مدرج 2 - مبنى أ (Auditorium 2, Building A)',
    floor: 'الطابق الأرضي',
    seatNumber: '4082',
    row: 'الصف السابع (مقعد 03)',
    invigilatorDoctor: 'Dr. Heba Gamal',
  },
];

export const mockDepartmentChoices: DepartmentChoice[] = [
  {
    id: 'cs',
    name: 'Computer Science (CS)',
    nameAr: 'قسم علوم الحاسب',
    minGpa: 3.0,
    seatsCapacity: 120,
    description: 'Algorithms, compilers, operating systems, theoretical computation, and distributed architectures.',
    descriptionAr: 'الخوارزميات، بناء المترجمات، نظم التشغيل، الحوسبة النظرية، والأنظمة الموزعة.',
    prerequisites: ['CS201', 'CS204'],
  },
  {
    id: 'ai',
    name: 'Artificial Intelligence (AI)',
    nameAr: 'قسم الذكاء الاصطناعي',
    minGpa: 3.2,
    seatsCapacity: 80,
    description: 'Machine learning, deep learning, computer vision, robotics, and generative AI systems.',
    descriptionAr: 'تعلم الآلة، التعلم العميق، الرؤية الحاسوبية، الروبوتات، والذكاء الاصطناعي التوليدي.',
    prerequisites: ['AI201', 'MATH102'],
  },
  {
    id: 'is',
    name: 'Information Systems (IS)',
    nameAr: 'قسم نظم المعلومات',
    minGpa: 2.6,
    seatsCapacity: 100,
    description: 'Enterprise databases, business intelligence, cloud data engineering, and ERP systems.',
    descriptionAr: 'قواعد البيانات المؤسسية، ذكاء الأعمال، هندسة البيانات السحابية، وأنظمة ERP.',
    prerequisites: ['IS201'],
  },
  {
    id: 'se',
    name: 'Software Engineering (SE)',
    nameAr: 'قسم هندسة البرمجيات',
    minGpa: 3.1,
    seatsCapacity: 90,
    description: 'Software architecture, DevOps, agile product engineering, and secure system design.',
    descriptionAr: 'معمارية البرمجيات، الديف أوبس، هندسة المنتجات البرمجية، وتصميم النظم الآمنة.',
    prerequisites: ['CS203'],
  },
];

export const initialAiAdvisorMessages: AiAdvisorMessage[] = [
  {
    id: 'ai-1',
    sender: 'advisor_ai',
    text: 'أهلاً بك يا كريم! أنا المرشد الأكاديمي الذكي (AI Academic Advisor) المعتمد في نظام ابن الهيثم. لقد قمت بتحليل سجلك الأكاديمي: معدلك التراكمي الحالي هو 3.42 (جيد جداً مرتفع)، وأتممت 84 ساعة من أصل 136 ساعة. كيف يمكنني مساعدتك في تخطيط مقرراتك القادمة أو متابعة تخرجك؟',
    timestamp: '10:00 AM',
    suggestedActions: [
      { label: 'ما هي المقررات المثالية لي في ربيع 2027؟', action: 'recommend_spring' },
      { label: 'هل يحق لي تسجيل مشروع التخرج؟', action: 'check_senior_project' },
      { label: 'كيف أرفع معدلي إلى امتياز (3.60+)؟', action: 'boost_gpa' },
      { label: 'مراجعة موقفي من الغياب وأعمال السنة', action: 'check_attendance' },
    ],
  },
];


// --- Extracted Component & Page Mock Data ---

export interface SisNotificationItem {
  id: string;
  titleKey: string;
  time: string;
  unread: boolean;
  to: string;
}

export const INITIAL_SIS_NOTIFS: SisNotificationItem[] = [
  {
    id: 'sn1',
    titleKey: 'ui.sis_components_common_NotificationBell.notif_sn1',
    time: '30m ago',
    unread: true,
    to: '/student/campus/courses',
  },
  {
    id: 'sn2',
    titleKey: 'ui.sis_components_common_NotificationBell.notif_sn2',
    time: '2h ago',
    unread: true,
    to: '/student/sis/attendance',
  },
  {
    id: 'sn3',
    titleKey: 'ui.sis_components_common_NotificationBell.notif_sn3',
    time: 'Yesterday',
    unread: false,
    to: '/student/sis/exam-schedule',
  },
];

export type SisInquiryCategory = 'paperwork' | 'registration' | 'tuition' | 'exams';

export interface SisOfficialInquiry {
  id: string;
  category: SisInquiryCategory;
  title: string;
  titleKey?: string;
  question: string;
  questionKey?: string;
  askedBy: string;
  askedAt: string;
  status: 'answered' | 'pending';
  officialReply?: string;
  officialReplyKey?: string;
  repliedBy?: string;
  repliedByKey?: string;
  officialRole?: string;
  repliedAt?: string;
}

export const INITIAL_SIS_OFFICIAL_INQUIRIES: SisOfficialInquiry[] = [
  {
    id: 'inq-1',
    category: 'paperwork',
    title: 'Stamping Enrollment Certificate for Passport / Embassy',
    titleKey: 'ui.sis_pages_OfficialInquiriesPage.inq_1_title',
    question:
      'After requesting an Arabic/English Enrollment Certificate from Document Requests, do I need to bring a physical stamp or is the QR code stamped at Student Affairs Room 102?',
    questionKey: 'ui.sis_pages_OfficialInquiriesPage.inq_1_question',
    askedBy: 'Kareem Tarek (Level 3)',
    askedAt: '2 hours ago',
    status: 'answered',
    officialReply:
      'For embassies and external government entities, collect the printed copy from Student Affairs Window 3 (Ground Floor, Bldg A) within 24 hours of payment to receive the official university seal.',
    officialReplyKey: 'ui.sis_pages_OfficialInquiriesPage.inq_1_reply',
    repliedBy: 'Mr. Hossam El-Din',
    repliedByKey: 'ui.sis_pages_OfficialInquiriesPage.inq_1_replied_by',
    officialRole: 'Student Affairs Office',
    repliedAt: '1 hour ago',
  },
  {
    id: 'inq-2',
    category: 'exams',
    title: 'Medical Excuse Submission Window for Missed Midterm',
    titleKey: 'ui.sis_pages_OfficialInquiriesPage.inq_2_title',
    question:
      'If a student is hospitalized on the day of a midterm, what is the maximum deadline to submit the stamped hospital report?',
    questionKey: 'ui.sis_pages_OfficialInquiriesPage.inq_2_question',
    askedBy: 'Salma Mahmoud (Level 2)',
    askedAt: 'Yesterday',
    status: 'answered',
    officialReply:
      'Per Faculty Bylaws Art. 14, stamped medical reports from a university or government hospital must be uploaded to SIS Requests AND handed to Student Affairs within 72 hours of the exam date.',
    officialReplyKey: 'ui.sis_pages_OfficialInquiriesPage.inq_2_reply',
    repliedBy: 'Prof. Dr. Ahmed Mansour',
    repliedByKey: 'ui.sis_pages_OfficialInquiriesPage.inq_2_replied_by',
    officialRole: 'Vice Dean / Academic Office',
    repliedAt: 'Yesterday',
  },
  {
    id: 'inq-3',
    category: 'tuition',
    title: 'Fawry Reference Expired Before Tuition Payment',
    titleKey: 'ui.sis_pages_OfficialInquiriesPage.inq_3_title',
    question:
      'My Fawry reference number expired after 48 hours. Will generating a new code apply late fees automatically?',
    questionKey: 'ui.sis_pages_OfficialInquiriesPage.inq_3_question',
    askedBy: 'Omar Sherif (Level 3)',
    askedAt: '2 days ago',
    status: 'answered',
    officialReply:
      'No late fee is applied as long as payment is completed before the semester registration close date (Dec 10). Simply click "Generate New Fawry Code" under Tuition & Billing.',
    officialReplyKey: 'ui.sis_pages_OfficialInquiriesPage.inq_3_reply',
    repliedBy: 'Mrs. Maha Ibrahim',
    repliedByKey: 'ui.sis_pages_OfficialInquiriesPage.inq_3_replied_by',
    officialRole: 'Finance & Billing Office',
    repliedAt: '2 days ago',
  },
  {
    id: 'inq-4',
    category: 'registration',
    title: 'Overload Petition (21 Credit Hours) for Graduation Semester',
    titleKey: 'ui.sis_pages_OfficialInquiriesPage.inq_4_title',
    question:
      'My GPA is 3.68 and I need 21 credits in Spring 2027 to graduate on time. Who signs the overload form?',
    questionKey: 'ui.sis_pages_OfficialInquiriesPage.inq_4_question',
    askedBy: 'Kareem Tarek (Level 3)',
    askedAt: '30 mins ago',
    status: 'pending',
  },
];

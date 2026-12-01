import { 
  DirectMessage, 
  ProjectListing, 
  LostAndFoundItem, 
  TimetableBlock, 
  CourseReview, 
  ForumQuestion, 
  AiTutorMessage 
} from '../types/campusLife';
import { sampleUsers, currentUser } from './mockData';

export const mockDirectMessages: Record<string, DirectMessage[]> = {
  'usr-st-02': [ // Omar Sherif
    {
      id: 'dm-1',
      senderId: 'usr-st-02',
      receiverId: currentUser.id,
      text: 'Hey Kareem! Are you teaming up with anyone for the Deep Learning computer vision project?',
      timestamp: 'Yesterday at 5:30 PM',
      isRead: true,
    },
    {
      id: 'dm-2',
      senderId: currentUser.id,
      receiverId: 'usr-st-02',
      text: 'Not yet! I was thinking of doing something with medical imaging or autonomous driving. Want to team up?',
      timestamp: 'Yesterday at 5:45 PM',
      isRead: true,
    },
    {
      id: 'dm-3',
      senderId: 'usr-st-02',
      receiverId: currentUser.id,
      text: 'Awesome, let\'s definitely do it! I have GPU server access on the faculty cluster. Let\'s meet after Algorithms lecture tomorrow.',
      timestamp: 'Yesterday at 6:10 PM',
      isRead: true,
    },
    {
      id: 'dm-4',
      senderId: 'usr-st-02',
      receiverId: currentUser.id,
      text: 'Also sent you an invite to our CS302 Raft team if you still need a group:',
      timestamp: 'Today at 10:15 AM',
      isRead: true,
      custom: {
        type: 'team_invite',
        courseCode: 'CS302',
        teamName: 'CS302 Team',
        inviteCode: 'CS302-R1',
        currentSize: 2,
        maxSize: 3,
        status: 'pending',
      },
    },
    {
      id: 'dm-5',
      senderId: currentUser.id,
      receiverId: 'usr-st-02',
      text: 'And I also requested to join your AI304 group:',
      timestamp: 'Today at 10:25 AM',
      isRead: true,
      custom: {
        type: 'team_join_request',
        courseCode: 'AI304',
        postTitle: 'Arabic Speech-to-Text Fine-Tuning Team',
        requesterName: 'Kareem Tarek',
        status: 'pending',
      },
    },
  ],
  'usr-ta-01': [ // Eng. Sarah Nabil
    {
      id: 'dms-1',
      senderId: currentUser.id,
      receiverId: 'usr-ta-01',
      text: 'Eng. Sarah, regarding Lab 4 question 3: does the Dijkstra algorithm need to handle negative edges?',
      timestamp: 'Today at 09:20 AM',
      isRead: true,
    },
    {
      id: 'dms-2',
      senderId: 'usr-ta-01',
      receiverId: currentUser.id,
      text: 'Good question Kareem! No, standard Dijkstra assumes non-negative edge weights. For negative edges, mention Bellman-Ford in your code comment.',
      timestamp: 'Today at 09:35 AM',
      isRead: true,
    },
    {
      id: 'dms-3',
      senderId: currentUser.id,
      receiverId: 'usr-ta-01',
      text: 'Thanks! I booked a quick office hours slot to walk through my Lab 4 solution:',
      timestamp: 'Today at 11:05 AM',
      isRead: true,
      custom: {
        type: 'office_hours_booked',
        staffName: 'Eng. Sarah Nabil (TA)',
        courseCode: 'CS301',
        dayTime: 'Sunday · 1:00 PM – 1:15 PM',
        location: 'Room C-204',
        topic: 'Lab 4 Dijkstra & Network Flow check-in',
        status: 'confirmed',
      },
    },
  ],
  'usr-st-03': [ // Nour El-Din
    {
      id: 'dmn-1',
      senderId: 'usr-st-03',
      receiverId: currentUser.id,
      text: 'Did you figure out the page table bug in xv6?',
      timestamp: '2 days ago',
      isRead: true,
    },
    {
      id: 'dmn-2',
      senderId: 'usr-st-03',
      receiverId: currentUser.id,
      text: 'Saw your post on Teammate Finder for CS301 — would love to pair up!',
      timestamp: 'Today at 12:10 PM',
      isRead: true,
      custom: {
        type: 'team_join_request',
        courseCode: 'CS301',
        postTitle: 'Graph & DP Assignment #3 Study/Coding Pair',
        requesterName: 'Nour El-Din',
        status: 'pending',
      },
    },
    {
      id: 'dmn-3',
      senderId: currentUser.id,
      receiverId: 'usr-st-03',
      text: 'Sent you the invite link to our CS301 pair:',
      timestamp: 'Today at 12:15 PM',
      isRead: true,
      custom: {
        type: 'team_invite',
        courseCode: 'CS301',
        teamName: 'CS301 Team',
        inviteCode: 'CS301-K9M',
        currentSize: 1,
        maxSize: 2,
        status: 'pending',
      },
    },
  ],
};

export const mockProjectListings: ProjectListing[] = [
  {
    id: 'proj-1',
    courseCode: 'CS302',
    courseName: 'Operating Systems & Concurrency',
    courseNameAr: 'نظم التشغيل والبرمجيات المتزامنة',
    title: 'Raft Key-Value Store — need 1 partner',
    titleAr: 'مشروع Raft Key-Value Store — مطلوب زميل واحد',
    creator: sampleUsers.student_nour,
    description: 'Lab Section 2. We already have 2 people working on the Raft log and WAL in C++/Rust. Looking for 1 more teammate to help with concurrency tests and benchmarks.',
    descriptionAr: 'سكشن 2. احنا اتنين شغالين على الـ Raft والـ WAL بلغة C++/Rust ومحتاجين شخص تالت يمسك التستنج والـ benchmarks.',
    skills: ['C++', 'Rust', 'Testing'],
    currentTeamSize: 2,
    maxTeamSize: 3,
    status: 'Open',
    postedAt: '2h ago',
  },
  {
    id: 'proj-2',
    courseCode: 'SE303',
    courseName: 'Software Architecture & Design Patterns',
    courseNameAr: 'معمارية البرمجيات وأنماط التصميم',
    title: 'Looking for a group for the Semester Project',
    titleAr: 'بدور على جروب لمشروع مادة SE303',
    creator: sampleUsers.student_omar,
    description: 'Section 4. Comfortable with React, TypeScript, and UML/architecture docs. Happy to join an existing group of 2-3 or start a new one.',
    descriptionAr: 'سكشن 4. عندي خبرة كويسة في React و TypeScript ورسومات الـ UML. متاح أنضم لجروب أو نبدأ جروب جديد.',
    skills: ['React', 'TypeScript', 'UML'],
    currentTeamSize: 1,
    maxTeamSize: 4,
    status: 'Open',
    postedAt: 'Yesterday',
  },
  {
    id: 'proj-3',
    courseCode: 'CS301',
    courseName: 'Advanced Algorithms & Complexity',
    courseNameAr: 'الخوارزميات المتقدمة ونظرية التعقيد',
    title: 'Graph & DP Assignment #3 Study/Coding Pair',
    titleAr: 'شريك لحل مشروع الرسوم البيانية والبرمجة الديناميكية',
    creator: currentUser,
    description: 'Looking for 1 partner to split implementation and test cases for the shortest-path & network flow project due next Thursday.',
    descriptionAr: 'بدور على زميل واحد نقسم مع بعض الكود وحالات الاختبار لمشروع الـ Network Flow قبل تسليم الخميس.',
    skills: ['Python', 'C++'],
    currentTeamSize: 1,
    maxTeamSize: 2,
    status: 'Open',
    postedAt: '1 day ago',
  },
  {
    id: 'proj-4',
    courseCode: 'AI304',
    courseName: 'Deep Learning & Neural Networks',
    courseNameAr: 'التعلم العميق والشبكات العصبية',
    title: 'Arabic Speech-to-Text Fine-Tuning Team',
    titleAr: 'فريق تدريب نموذج تحويل الصوت العربي لنص',
    creator: sampleUsers.student_nour,
    description: 'We have Colab Pro credits and dataset preprocessing done. Looking for 1 person who knows PyTorch or HuggingFace.',
    descriptionAr: 'جهزنا الداتا وعندنا رصيد Colab Pro، محتاجين شخص واحد فاهم PyTorch أو HuggingFace.',
    skills: ['PyTorch', 'HuggingFace'],
    currentTeamSize: 2,
    maxTeamSize: 3,
    status: 'Open',
    postedAt: '2 days ago',
  },
  {
    id: 'proj-5',
    courseCode: 'GRAD',
    courseName: 'Graduation Project',
    courseNameAr: 'مشروع التخرج',
    title: 'Indoor Drone Navigation (ROS2 + Edge AI)',
    titleAr: 'ملاحة الطائرات المسيرة داخل المباني (ROS2)',
    creator: sampleUsers.student_omar,
    description: 'Senior graduation team of 2. Looking for 1-2 more students interested in embedded C++ or a simple web monitoring dashboard.',
    descriptionAr: 'فريق مشروع تخرج من اتنين، محتاجين 1 أو 2 مهتمين بالـ Embedded C++ أو لوحة تحكم ويب.',
    skills: ['ROS2', 'C++', 'React'],
    currentTeamSize: 2,
    maxTeamSize: 4,
    status: 'Open',
    postedAt: '3 days ago',
  },
  {
    id: 'proj-6',
    courseCode: 'OTHER',
    courseName: 'Hackathon / General',
    courseNameAr: 'هاكاثون / عام',
    title: 'National AI Health Hackathon — Need UI/Flutter',
    titleAr: 'هاكاثون الذكاء الاصطناعي الصحي — مطلوب UI/Flutter',
    creator: sampleUsers.student_omar,
    description: 'Backend & AI APIs are ready. Need 1 person to help wire up the mobile screens over the weekend.',
    descriptionAr: 'الـ Backend والـ AI جاهزين، محتاجين شخص واحد يخلص شاشات الموبايل في الويك إند.',
    skills: ['Flutter', 'Figma'],
    currentTeamSize: 3,
    maxTeamSize: 4,
    status: 'Open',
    postedAt: '4 days ago',
  },
];

export const mockLostAndFound: LostAndFoundItem[] = [
  {
    id: 'lf-1',
    title: 'Casio fx-991ARX Scientific Calculator',
    titleAr: 'آلة حاسبة كاسيو علمية سوداء fx-991',
    type: 'found',
    location: 'Auditorium 2, Building A, Row 4',
    date: '2026-11-18',
    description: 'Found after CS301 Algorithms lecture on desk #12. Handed to security office or message me.',
    contactUser: sampleUsers.student_omar,
    status: 'active',
  },
  {
    id: 'lf-2',
    title: 'Student ID Card & National ID in Black Leather Wallet',
    titleAr: 'محفظة سوداء بها كارنيه الكلية والبطاقة الشخصية',
    type: 'lost',
    location: 'Near Central Library & Cafeteria',
    date: '2026-11-17',
    description: 'Lost yesterday around 2:00 PM. Contains Cairo University FCAI ID and ATM card. Please contact if found!',
    contactUser: sampleUsers.student_nour,
    status: 'active',
  },
  {
    id: 'lf-3',
    title: 'HP 65W Blue-Pin Laptop Charger',
    titleAr: 'شاحن لابتوب HP أصلي 65 وات',
    type: 'found',
    location: 'Lab 305 Ground Floor',
    date: '2026-11-16',
    description: 'Left plugged into wall socket under bench 3.',
    contactUser: sampleUsers.ta_sarah,
    status: 'resolved',
  },
];

export const mockWeeklyTimetable: TimetableBlock[] = [
  // Sunday
  {
    id: 'tb-1',
    day: 'Sunday',
    startTime: '09:00',
    endTime: '11:00',
    courseCode: 'CS301',
    courseName: 'Advanced Algorithms',
    hall: 'Auditorium 2 (مدرج 2)',
    instructor: 'Prof. Dr. Ahmed Mansour',
    type: 'lecture',
    color: 'bg-blue-600 text-white border-blue-700',
  },
  {
    id: 'tb-2',
    day: 'Sunday',
    startTime: '12:00',
    endTime: '14:00',
    courseCode: 'AI304',
    courseName: 'Deep Learning',
    hall: 'Hall 105 (قاعة 105)',
    instructor: 'Dr. Mona El-Sayed',
    type: 'lecture',
    color: 'bg-purple-600 text-white border-purple-700',
  },
  // Monday
  {
    id: 'tb-3',
    day: 'Monday',
    startTime: '10:00',
    endTime: '12:00',
    courseCode: 'CS302',
    courseName: 'Operating Systems',
    hall: 'Hall 301 (قاعة 301)',
    instructor: 'Dr. Khaled Radwan',
    type: 'lecture',
    color: 'bg-emerald-600 text-white border-emerald-700',
  },
  {
    id: 'tb-4',
    day: 'Monday',
    startTime: '13:00',
    endTime: '15:00',
    courseCode: 'CS301',
    courseName: 'Algorithms Lab',
    hall: 'Lab 4B (معمل 4ب)',
    instructor: 'Eng. Sarah Nabil',
    type: 'lab',
    color: 'bg-blue-500 text-white border-blue-600',
  },
  // Tuesday
  {
    id: 'tb-5',
    day: 'Tuesday',
    startTime: '10:00',
    endTime: '12:00',
    courseCode: 'AI304',
    courseName: 'PyTorch Lab',
    hall: 'Lab 3 (معمل 3)',
    instructor: 'Eng. Omar Sherif (Teaching Team)',
    type: 'lab',
    color: 'bg-purple-500 text-white border-purple-600',
  },
  {
    id: 'tb-6',
    day: 'Tuesday',
    startTime: '14:00',
    endTime: '16:00',
    courseCode: 'SE303',
    courseName: 'Software Architecture',
    hall: 'Hall 204 (قاعة 204)',
    instructor: 'Dr. Heba Gamal',
    type: 'lecture',
    color: 'bg-amber-600 text-white border-amber-700',
  },
  // Wednesday
  {
    id: 'tb-7',
    day: 'Wednesday',
    startTime: '09:00',
    endTime: '11:00',
    courseCode: 'IS305',
    courseName: 'Cloud Databases',
    hall: 'Hall 402 (قاعة 402)',
    instructor: 'Dr. Tarek Youssef',
    type: 'lecture',
    color: 'bg-cyan-600 text-white border-cyan-700',
  },
  {
    id: 'tb-8',
    day: 'Wednesday',
    startTime: '12:00',
    endTime: '14:00',
    courseCode: 'CS302',
    courseName: 'xv6 OS Kernel Lab',
    hall: 'Lab 2 (معمل 2)',
    instructor: 'Eng. Mostafa Kamel',
    type: 'lab',
    color: 'bg-emerald-500 text-white border-emerald-600',
  },
  // Thursday
  {
    id: 'tb-9',
    day: 'Thursday',
    startTime: '10:00',
    endTime: '12:00',
    courseCode: 'SE303',
    courseName: 'Design Patterns Section',
    hall: 'Seminar Hall A',
    instructor: 'Eng. Dina Fathy',
    type: 'section',
    color: 'bg-amber-500 text-white border-amber-600',
  },
];

export const mockCourseReviews: CourseReview[] = [
  {
    id: 'rev-1',
    courseCode: 'CS301',
    courseName: 'Advanced Algorithms & Complexity',
    author: {
      ...sampleUsers.student_omar,
      name: 'Aly Mahmoud (Class of 2025)',
    },
    seniorYear: 'Level 4 Senior',
    rating: 4.8,
    difficulty: 'Challenging',
    adviceText: 'The course is amazing if you practice weekly on Codeforces or LeetCode. Do not postpone Dynamic Programming until the week of the exam. Dr. Ahmed loves testing state transition formulas and recurrence relations.',
    examTips: 'Focus heavily on Dijkstra proofs, Bellman-Ford negative cycle detection, and Knapsack 0/1 memory optimization.',
    upvotes: 48,
    postedDate: '2 weeks ago',
  },
  {
    id: 'rev-2',
    courseCode: 'CS302',
    courseName: 'Operating Systems & Concurrency',
    author: {
      ...sampleUsers.student_nour,
      name: 'Hesham Mostafa (Class of 2025)',
    },
    seniorYear: 'Level 4 Senior',
    rating: 4.5,
    difficulty: 'Hardcore',
    adviceText: 'The xv6 unix lab projects take serious time. Start them the same day they are announced. Understand how page tables (walkpgdir) and fork/exec system calls work in assembly.',
    examTips: 'Midterm has tricky synchronization questions with mutexes, semaphores, and condition variables. Trace the threads step-by-step.',
    upvotes: 62,
    postedDate: '1 month ago',
  },
];

export const mockForumQuestions: ForumQuestion[] = [
  {
    id: 'q-1',
    title: 'How to optimize 0/1 Knapsack to 1D array space without overwriting needed states?',
    content: 'When reducing DP table from dp[i][w] to dp[w], if I iterate w from 0 to W, it behaves like unbounded knapsack. Can someone explain the backward iteration loop?',
    author: sampleUsers.student_omar,
    courseCode: 'CS301',
    tags: ['dynamic-programming', 'knapsack', 'c++'],
    upvotes: 24,
    answersCount: 3,
    isResolved: true,
    createdAt: '3 hours ago',
    bestAnswer: {
      author: currentUser,
      content: 'By iterating backwards (for w = W down to weight[i]), the value dp[w - weight[i]] has not yet been updated in the current step, which means it still represents the result from the previous item (i - 1). This completely prevents item reuse!',
      isVerifiedByTA: true,
      upvotes: 31,
    },
  },
  {
    id: 'q-2',
    title: 'xv6 kernel panic on sys_kill when passing invalid PID: where should we check the proc table?',
    content: 'Our group is implementing sys_kill in xv6 for Lab 3. When calling with pid -1, the kernel faults. Should we acquire ptable.lock before traversing?',
    author: sampleUsers.student_nour,
    courseCode: 'CS302',
    tags: ['xv6', 'concurrency', 'kernel'],
    upvotes: 18,
    answersCount: 2,
    isResolved: true,
    createdAt: 'Yesterday',
    bestAnswer: {
      author: sampleUsers.ta_sarah,
      content: 'Yes! Always acquire acquire(&ptable.lock) before iterating through the proc array, and make sure to release it before returning with an error code.',
      isVerifiedByTA: true,
      upvotes: 22,
    },
  },
];

export const initialAiTutorChat: AiTutorMessage[] = [
  {
    id: 'tut-1',
    sender: 'ai_tutor',
    text: 'Hello Kareem! I am your StudySync AI Course Companion. I am trained on your faculty slides, syllabus, and past midterm exams for Fall 2026 (Algorithms, OS, Deep Learning, Cloud DB, Software Architecture). What concept can I break down for you today?',
    timestamp: '11:00 AM',
    suggestedTopics: [
      'Explain Dynamic Programming Memoization vs Tabulation',
      'How does xv6 implement Process Context Switching?',
      'Quiz me with 3 practice questions for CS301',
      'Explain Backpropagation in CNNs step by step',
    ],
  },
];


// --- Extracted Component & Page Mock Data ---

export interface CampusNotificationItem {
  id: string;
  titleKey: string;
  time: string;
  unread: boolean;
  to: string;
}

export const INITIAL_CAMPUS_NOTIFS: CampusNotificationItem[] = [
  {
    id: 'n1',
    titleKey: 'ui.campus_components_common_NotificationBell.notif_n1',
    time: '15m ago',
    unread: true,
    to: '/student/campus/materials',
  },
  {
    id: 'n2',
    titleKey: 'ui.campus_components_common_NotificationBell.notif_n2',
    time: '1h ago',
    unread: true,
    to: '/student/campus/office-hours',
  },
  {
    id: 'n3',
    titleKey: 'ui.campus_components_common_NotificationBell.notif_n3',
    time: '3h ago',
    unread: false,
    to: '/student/campus/assignments',
  },
];

export interface CopilotMediaAttachment {
  id: string;
  name: string;
  size: string;
  kind: 'image' | 'audio' | 'file';
  url?: string;
}

export interface CopilotChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  attachments?: CopilotMediaAttachment[];
}

export interface CopilotChatSession {
  id: string;
  title: string;
  courseCode: string;
  updatedAt: string;
  messages: CopilotChatMessage[];
}

export const COPILOT_COURSES = [
  { code: 'GEN', name: 'General (No Subject)' },
  { code: 'HUM201', name: 'Research Methodology & Ethics' },
  { code: 'ENG204', name: 'Technical & Academic Presentations' },
  { code: 'CS301', name: 'Advanced Algorithms' },
  { code: 'CS302', name: 'Operating Systems' },
  { code: 'AI304', name: 'Applied Data & Neural Models' },
];

export const DEFAULT_COPILOT_SESSIONS: CopilotChatSession[] = [
  {
    id: 'session-1',
    title: 'General Study & Lecture Notes',
    courseCode: 'GEN',
    updatedAt: 'Today',
    messages: [
      {
        id: 'm1',
        role: 'user',
        content: 'Summarize the three core ethical principles from the Belmont Report.',
        timestamp: '10:15 AM',
      },
      {
        id: 'm2',
        role: 'assistant',
        content: `### The Belmont Report — 3 Core Ethical Principles

1. **Respect for Persons (Autonomy)** — Voluntary participation via informed consent and extra protection for vulnerable groups.
2. **Beneficence** — Maximize benefits while minimizing physical, psychological, and privacy risks.
3. **Justice** — Fair distribution of research burdens and benefits across populations.`,
        timestamp: '10:15 AM',
      },
    ],
  },
];

export interface CareerOpportunityPost {
  id: string;
  platform: 'Campus Official' | 'LinkedIn' | 'X' | 'Facebook';
  groupName?: string;
  groupAvatar?: string;
  authorName: string;
  authorHandle?: string;
  authorAvatar?: string;
  postedAt: string;
  titleKey: string;
  bodyKey: string;
  likes?: number;
  comments?: number;
  link?: string;
}

export const CAREER_OPPORTUNITY_POSTS: CareerOpportunityPost[] = [
  {
    id: 'op-1',
    platform: 'LinkedIn',
    authorName: 'University Career Center',
    authorHandle: '@univ-careers',
    authorAvatar:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=120&q=80',
    postedAt: '2h ago',
    titleKey: 'ui.campus_pages_CareerTrackPage.post_op1_title',
    bodyKey: 'ui.campus_pages_CareerTrackPage.post_op1_body',
    likes: 124,
    comments: 19,
    link: 'https://example.edu/careers',
  },
  {
    id: 'op-2',
    platform: 'Campus Official',
    authorName: 'Prof. Dr. Ahmed Mansour',
    authorAvatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    postedAt: 'Yesterday',
    titleKey: 'ui.campus_pages_CareerTrackPage.post_op2_title',
    bodyKey: 'ui.campus_pages_CareerTrackPage.post_op2_body',
    likes: 42,
    comments: 8,
  },
  {
    id: 'op-3',
    platform: 'Facebook',
    groupName: 'Egypt Scholarships & Exchange Hub',
    groupAvatar:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=120&q=80',
    authorName: 'Nourhan Khaled',
    authorAvatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
    postedAt: '2 days ago',
    titleKey: 'ui.campus_pages_CareerTrackPage.post_op3_title',
    bodyKey: 'ui.campus_pages_CareerTrackPage.post_op3_body',
    likes: 215,
    comments: 37,
    link: 'https://erasmus-plus.ec.europa.eu',
  },
  {
    id: 'op-4',
    platform: 'X',
    authorName: 'Student Union & Career Office',
    authorHandle: '@FCAI_Union',
    authorAvatar:
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80',
    postedAt: '3 days ago',
    titleKey: 'ui.campus_pages_CareerTrackPage.post_op4_title',
    bodyKey: 'ui.campus_pages_CareerTrackPage.post_op4_body',
    likes: 89,
    comments: 14,
  },
];

export const LOST_AND_FOUND_SAMPLE_PHOTOS: Record<string, string> = {
  'lf-1':
    'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&w=600&q=80',
  'lf-3':
    'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80',
};

export interface StudentTask {
  id: string;
  title: string;
  courseCode: string;
  due: string;
  done: boolean;
}

export const DEFAULT_STUDENT_TASKS: StudentTask[] = [
  { id: 't1', title: 'Submit CS301 Assignment #3 (DP & Knapsack)', courseCode: 'CS301', due: 'Fri 11:59 PM', done: false },
  { id: 't2', title: 'Finish xv6 page table trap debugging', courseCode: 'CS302', due: 'Sat', done: false },
  { id: 't3', title: 'Review Lecture 7 DP slides before lab', courseCode: 'CS301', due: 'Completed', done: true },
];

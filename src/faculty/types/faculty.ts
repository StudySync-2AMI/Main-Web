export interface FacultyProfile {
  id: string;
  name: string;
  nameAr: string;
  title: string;
  titleAr: string;
  department: string;
  departmentAr: string;
  faculty: string;
  email: string;
  avatar: string;
  officeLocation: string;
  officeHours: string;
  bio: string;
  specializations: string[];
  teachingAssistants: {
    id: string;
    name: string;
    nameAr: string;
    email: string;
    courses: string[];
    avatar: string;
  }[];
}

export interface FacultyCourse {
  code: string;
  title: string;
  titleAr: string;
  sectionCount: number;
  enrolledStudents: number;
  creditHours: number;
  schedule: {
    day: 'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday';
    time: string;
    hall: string;
    type: 'lecture' | 'lab';
  }[];
  channelId: string;
}

export interface StudentRosterEntry {
  studentId: string;
  name: string;
  nameAr: string;
  avatar: string;
  courseCode: string;
  sectionGroup: string;
  lecturesTotal: number;
  lecturesAttended: number;
  sectionsTotal: number;
  sectionsAttended: number;
  totalSessions: number;
  attendedSessions: number;
  absentSessions: number;
  presentToday: boolean;
  quizScore: number; // /10
  midtermScore: number; // /20
  labScore: number; // /10
  gpa: number;
}

export interface GradeAppealRequest {
  id: string;
  studentId: string;
  studentName: string;
  studentNameAr: string;
  courseCode: string;
  assessment: string;
  currentScore: string;
  receiptCode: string;
  feePaidEgp: number;
  reason: string;
  submittedAt: string;
  status: 'pending' | 'approved' | 'rejected';
  resolutionNote?: string;
}

export interface FacultyMaterial {
  id: string;
  courseCode: string;
  title: string;
  type: 'lecture' | 'lab' | 'summary' | 'past-exam';
  fileSize: string;
  fileType: string;
  uploadDate: string;
  downloads: number;
  publishedToCampusHub: boolean;
}

export interface FacultyChannelMessage {
  id: string;
  channelId: string;
  senderName: string;
  senderRole: 'doctor' | 'ta' | 'student';
  avatar: string;
  content: string;
  timestamp: string;
  pinned?: boolean;
  threadLocked?: boolean;
  attachment?: {
    fileName: string;
    fileSize: string;
    materialType: 'lecture' | 'lab' | 'summary' | 'assignment';
  };
  replies: {
    id: string;
    senderName: string;
    senderRole: 'doctor' | 'ta' | 'student';
    content: string;
    timestamp: string;
  }[];
}

export interface FacultyChannel {
  id: string;
  name: string;
  nameAr: string;
  courseCode?: string;
  isBroadcastOnly: boolean;
  threadsLocked: boolean;
  memberCount: number;
}

export interface AdvisingRequest {
  id: string;
  studentId: string;
  studentName: string;
  studentNameAr: string;
  level: number;
  gpa: number;
  requestedCredits: number;
  maxAllowedCredits: number;
  requestedCourses: string[];
  note: string;
  status: 'pending' | 'approved' | 'flagged';
}

export interface FacultyForumItem {
  id: string;
  courseCode: string;
  studentName: string;
  title: string;
  content: string;
  upvotes: number;
  isVerified: boolean;
  officialAnswer?: string;
  createdAt: string;
}


export type AdminTab = 'users' | 'academics' | 'sis' | 'assignments' | 'campus' | 'system';

export interface AdminUserRow {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'ta' | 'professor' | 'it_admin';
  department: string;
  status: 'active' | 'suspended';
}

export interface AdminCourseRow {
  code: string;
  title: string;
  department: string;
  doctor: string;
  ta: string;
  semester: string;
  capacity: number;
}

export interface AdminRoomRow {
  id: string;
  name: string;
  building: string;
  capacity: number;
  type: 'Lecture Hall' | 'Lab' | 'Office';
  status: 'available' | 'maintenance';
}

export interface AdminGradeRow {
  id: string;
  studentName: string;
  studentId: string;
  courseCode: string;
  midterm: number;
  yearWork: number;
  finalExam: number;
}

export interface AdminPaymentRow {
  id: string;
  studentName: string;
  title: string;
  amount: string;
  status: 'paid' | 'pending' | 'waived';
}

export interface AdminInquiryRow {
  id: string;
  studentName: string;
  subject: string;
  department: string;
  status: 'open' | 'resolved';
}

export interface AdminAssignmentRow {
  id: string;
  courseCode: string;
  title: string;
  dueDate: string;
  maxPoints: number;
  teamRequired: boolean;
}

export interface AdminTeamRow {
  id: string;
  courseCode: string;
  name: string;
  members: string[];
  isLocked: boolean;
}

export interface AdminAnnouncementRow {
  id: string;
  author: string;
  title: string;
  platform: string;
}

export interface AuditEntry {
  id: string;
  time: string;
  actor: string;
  action: string;
}

export type NotifyFn = (msg: string, logAction?: string) => void;


export type DayOfWeek = 'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday';

export interface ScheduleSlot {
  day: DayOfWeek;
  startTime: string; // e.g. "09:00"
  endTime: string;   // e.g. "11:00"
  hall: string;      // e.g. "Hall 301"
  type: 'Lecture' | 'Lab' | 'Section';
}

export interface Course {
  code: string;
  title: string;
  titleAr: string;
  credits: number;
  department: string;
  doctor: string;
  teachingAssistant?: string;
  prerequisites: string[]; // Course codes required
  prerequisiteMet: boolean;
  schedule: ScheduleSlot[];
  totalSeats: number;
  enrolledCount: number;
  category: 'Major Mandatory' | 'Major Elective' | 'Faculty Core' | 'University Req';
  semester: string;
}

export interface RegisteredCourse {
  course: Course;
  registeredAt: string;
  status: 'Registered' | 'Pending Approval' | 'Waitlist';
}


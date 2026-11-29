export interface CourseAttendance {
  courseCode: string;
  courseName: string;
  totalLectures: number;
  attendedLectures: number;
  missedLectures: number;
  absencePercentage: number;
  warningStatus: 'safe' | 'warning1' | 'warning2' | 'denied';
  lastAttended: string;
}

export interface YearWorkCourseGrade {
  courseCode: string;
  courseName: string;
  midtermMark: number;       // out of 20
  practicalMark: number;     // out of 10
  quizzesMark: number;       // out of 10
  attendanceMark: number;    // out of 10
  totalYearWork: number;     // out of 50
  finalExamTotal: number;    // out of 50 (or 100 total)
  status: 'Published' | 'Under Review' | 'Disputed';
  hasActiveGrievance?: boolean;
}

export interface ExamSeatSchedule {
  courseCode: string;
  courseName: string;
  examDate: string;
  examTime: string;          // e.g. "09:00 AM - 12:00 PM"
  hall: string;              // e.g. "مدرج 2 - مبنى أ"
  floor: string;             // e.g. "الطابق الثاني"
  seatNumber: string;        // e.g. "4082"
  row: string;               // e.g. "الصف الخامس (B5)"
  invigilatorDoctor: string;
}

export interface DepartmentChoice {
  id: string;
  name: string;
  nameAr: string;
  minGpa: number;
  seatsCapacity: number;
  description: string;
  descriptionAr: string;
  prerequisites: string[];
}

export interface AiAdvisorMessage {
  id: string;
  sender: 'student' | 'advisor_ai';
  text: string;
  timestamp: string;
  suggestedActions?: { label: string; action: string }[];
}


import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { sampleCourses } from '../../campus/data/mockData';
import { CourseSubject } from '../../campus/types/material';

export interface CourseJoinRequest {
  id: string;
  courseCode: string;
  studentName: string;
  studentId: string;
  note?: string;
  status: 'pending' | 'approved' | 'rejected';
  requestedAt: string;
}

export const DISCOVERABLE_CATALOG: (CourseSubject & {
  creditHours: number;
  category: string;
})[] = [
  {
    code: 'AI301',
    title: 'Applied Deep Learning & Vision',
    titleAr: 'التعلم العميق والرؤية الحاسوبية',
    department: 'Artificial Intelligence',
    doctor: 'Dr. Mona El-Sayed',
    materialsCount: 8,
    semester: 'Fall 2026',
    icon: 'Cpu',
    creditHours: 3,
    category: 'programming',
  },
  {
    code: 'SEC204',
    title: 'Network & Cloud Security',
    titleAr: 'أمن الشبكات والحوسبة السحابية',
    department: 'Computer Science',
    doctor: 'Dr. Tarek Fouad',
    materialsCount: 6,
    semester: 'Fall 2026',
    icon: 'Shield',
    creditHours: 3,
    category: 'engineering',
  },
  {
    code: 'CLOUD310',
    title: 'Distributed Cloud Systems',
    titleAr: 'الأنظمة السحابية الموزعة',
    department: 'Computer Science',
    doctor: 'Prof. Dr. Ahmed Mansour',
    materialsCount: 10,
    semester: 'Fall 2026',
    icon: 'Cloud',
    creditHours: 3,
    category: 'programming',
  },
];

export const ENROLLED_STORAGE_KEY = 'studysync_enrolled_courses_v1';
export const REQUESTS_STORAGE_KEY = 'studysync_course_join_requests_v1';

const SEED_JOIN_REQUESTS: CourseJoinRequest[] = [
  {
    id: 'jr-seed-1',
    courseCode: 'CS301',
    studentName: 'Omar Mahmoud',
    studentId: '20240118',
    note: 'Transferred from Section B, need access to lecture slides.',
    status: 'pending',
    requestedAt: '2 hours ago',
  },
];

function loadEnrolledCodes(): string[] {
  try {
    const raw = localStorage.getItem(ENROLLED_STORAGE_KEY);
    if (!raw) return sampleCourses.map((c) => c.code);
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : sampleCourses.map((c) => c.code);
  } catch {
    return sampleCourses.map((c) => c.code);
  }
}

function loadJoinRequests(): CourseJoinRequest[] {
  try {
    const raw = localStorage.getItem(REQUESTS_STORAGE_KEY);
    if (!raw) return SEED_JOIN_REQUESTS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SEED_JOIN_REQUESTS;
  } catch {
    return SEED_JOIN_REQUESTS;
  }
}

interface EnrollmentState {
  enrolledCodes: string[];
  joinRequests: CourseJoinRequest[];
}

const initialState: EnrollmentState = {
  enrolledCodes: loadEnrolledCodes(),
  joinRequests: loadJoinRequests(),
};

const enrollmentSlice = createSlice({
  name: 'enrollment',
  initialState,
  reducers: {
    dropCourse(state, action: PayloadAction<string>) {
      state.enrolledCodes = state.enrolledCodes.filter((c) => c !== action.payload);
    },
    restoreCourse(state, action: PayloadAction<string>) {
      if (!state.enrolledCodes.includes(action.payload)) {
        state.enrolledCodes.unshift(action.payload);
      }
    },
    submitJoinRequest(
      state,
      action: PayloadAction<{
        courseCode: string;
        studentName: string;
        studentId: string;
        note?: string;
      }>
    ) {
      const normalized = action.payload.courseCode
        .trim()
        .toUpperCase()
        .replace(/\s+/g, '');
      state.joinRequests.unshift({
        id: `jr-${Date.now()}`,
        courseCode: normalized,
        studentName: action.payload.studentName,
        studentId: action.payload.studentId,
        note: action.payload.note?.trim() || undefined,
        status: 'pending',
        requestedAt: 'Just now',
      });
    },
    cancelJoinRequest(state, action: PayloadAction<string>) {
      state.joinRequests = state.joinRequests.filter((r) => r.id !== action.payload);
    },
    resolveJoinRequest(
      state,
      action: PayloadAction<{ requestId: string; decision: 'approved' | 'rejected' }>
    ) {
      const target = state.joinRequests.find((r) => r.id === action.payload.requestId);
      if (target) {
        target.status = action.payload.decision;
        if (
          action.payload.decision === 'approved' &&
          !state.enrolledCodes.includes(target.courseCode)
        ) {
          state.enrolledCodes.unshift(target.courseCode);
        }
      }
    },
    resetEnrollment(state) {
      state.enrolledCodes = sampleCourses.map((c) => c.code);
      state.joinRequests = SEED_JOIN_REQUESTS;
    },
  },
});

export function selectEnrolledCoursesList(codes: string[]): CourseSubject[] {
  const pool = [...sampleCourses, ...DISCOVERABLE_CATALOG];
  return codes
    .map((code) => pool.find((c) => c.code === code))
    .filter((c): c is CourseSubject => Boolean(c));
}

export const {
  dropCourse,
  restoreCourse,
  submitJoinRequest,
  cancelJoinRequest,
  resolveJoinRequest,
  resetEnrollment,
} = enrollmentSlice.actions;
export default enrollmentSlice.reducer;


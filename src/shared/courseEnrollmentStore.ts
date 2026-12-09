import { CourseSubject } from '../campus/types/material';
import { sampleCourses } from '../campus/data/mockData';

export interface CourseJoinRequest {
  id: string;
  courseCode: string;
  studentName: string;
  studentId: string;
  note?: string;
  status: 'pending' | 'approved' | 'rejected';
  requestedAt: string;
}

export const DISCOVERABLE_CATALOG: (CourseSubject & { creditHours: number; category: string })[] = [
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

const ENROLLED_STORAGE_KEY = 'studysync_enrolled_courses_v1';
const REQUESTS_STORAGE_KEY = 'studysync_course_join_requests_v1';
export const ENROLLMENT_UPDATED_EVENT = 'studysync_enrollment_updated';

function readEnrolledCodes(): string[] {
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

function writeEnrolledCodes(codes: string[]): void {
  try {
    localStorage.setItem(ENROLLED_STORAGE_KEY, JSON.stringify(codes));
    window.dispatchEvent(new CustomEvent(ENROLLMENT_UPDATED_EVENT));
  } catch {
    // ignore
  }
}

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

function readJoinRequests(): CourseJoinRequest[] {
  try {
    const raw = localStorage.getItem(REQUESTS_STORAGE_KEY);
    if (!raw) return SEED_JOIN_REQUESTS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SEED_JOIN_REQUESTS;
  } catch {
    return SEED_JOIN_REQUESTS;
  }
}

function writeJoinRequests(items: CourseJoinRequest[]): void {
  try {
    localStorage.setItem(REQUESTS_STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent(ENROLLMENT_UPDATED_EVENT));
  } catch {
    // ignore
  }
}

export function getEnrolledCourses(): CourseSubject[] {
  const codes = readEnrolledCodes();
  const pool = [...sampleCourses, ...DISCOVERABLE_CATALOG];
  return codes
    .map((code) => pool.find((c) => c.code === code))
    .filter((c): c is CourseSubject => Boolean(c));
}

export function dropEnrolledCourse(courseCode: string): string[] {
  const next = readEnrolledCodes().filter((c) => c !== courseCode);
  writeEnrolledCodes(next);
  return next;
}

export function restoreEnrolledCourse(courseCode: string): string[] {
  const current = readEnrolledCodes();
  if (current.includes(courseCode)) return current;
  const next = [courseCode, ...current];
  writeEnrolledCodes(next);
  return next;
}

export function getJoinRequests(courseCode?: string): CourseJoinRequest[] {
  const all = readJoinRequests();
  return courseCode ? all.filter((r) => r.courseCode === courseCode) : all;
}

export function submitCourseJoinRequest(params: {
  courseCode: string;
  studentName: string;
  studentId: string;
  note?: string;
}): CourseJoinRequest {
  const normalizedCode = params.courseCode.trim().toUpperCase().replace(/\s+/g, '');
  const req: CourseJoinRequest = {
    id: `jr-${Date.now()}`,
    courseCode: normalizedCode,
    studentName: params.studentName,
    studentId: params.studentId,
    note: params.note?.trim() || undefined,
    status: 'pending',
    requestedAt: 'Just now',
  };
  const current = readJoinRequests();
  writeJoinRequests([req, ...current]);
  return req;
}

export function cancelCourseJoinRequest(requestId: string): void {
  writeJoinRequests(readJoinRequests().filter((r) => r.id !== requestId));
}

export function resolveCourseJoinRequest(
  requestId: string,
  decision: 'approved' | 'rejected'
): void {
  const current = readJoinRequests();
  const target = current.find((r) => r.id === requestId);
  const next = current.map((r) =>
    r.id === requestId ? { ...r, status: decision } : r
  );
  writeJoinRequests(next);
  if (decision === 'approved' && target) {
    restoreEnrolledCourse(target.courseCode);
  }
}


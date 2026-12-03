export type AttendanceSessionType = 'lecture' | 'lab' | 'section';

export interface AttendanceCheckInEntry {
  studentId: string;
  studentName: string;
  studentNameAr: string;
  checkedInAt: string; // ISO string
}

export interface AttendanceSession {
  id: string;
  courseCode: string;
  courseTitle: string;
  courseTitleAr: string;
  sessionType: AttendanceSessionType;
  sectionLabel: string;
  code: string;
  createdAt: number; // epoch ms
  expiresAt: number | null; // epoch ms or null when no time limit
  createdBy: string;
  checkedInStudents: AttendanceCheckInEntry[];
}

export type CheckInResult =
  | { ok: true; session: AttendanceSession }
  | { ok: false; reason: 'invalid' | 'expired' | 'already_checked_in' };

const STORAGE_KEY = 'studysync_attendance_sessions_v1';
export const ATTENDANCE_UPDATED_EVENT = 'studysync_attendance_updated';

function readSessions(): AttendanceSession[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeSessions(sessions: AttendanceSession[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
    window.dispatchEvent(new CustomEvent(ATTENDANCE_UPDATED_EVENT));
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export function generateSessionCode(
  courseCode: string,
  sessionType: AttendanceSessionType
): string {
  const prefixMap: Record<AttendanceSessionType, string> = {
    lecture: 'LEC',
    lab: 'LAB',
    section: 'SEC',
  };
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `${courseCode}-${prefixMap[sessionType]}-${randomDigits}`;
}

export function startAttendanceSession(params: {
  courseCode: string;
  courseTitle: string;
  courseTitleAr: string;
  sessionType: AttendanceSessionType;
  sectionLabel: string;
  durationMinutes: number | null;
  createdBy: string;
}): AttendanceSession {
  const now = Date.now();
  const sessions = readSessions().filter(
    (s) =>
      !(
        s.courseCode === params.courseCode &&
        s.sessionType === params.sessionType &&
        (s.expiresAt === null || s.expiresAt > now)
      )
  );

  const validMinutes =
    params.durationMinutes !== null && params.durationMinutes > 0
      ? params.durationMinutes
      : null;

  const session: AttendanceSession = {
    id: `att-${now}-${Math.floor(Math.random() * 1000)}`,
    courseCode: params.courseCode,
    courseTitle: params.courseTitle,
    courseTitleAr: params.courseTitleAr,
    sessionType: params.sessionType,
    sectionLabel: params.sectionLabel.trim(),
    code: generateSessionCode(params.courseCode, params.sessionType),
    createdAt: now,
    expiresAt: validMinutes !== null ? now + validMinutes * 60 * 1000 : null,
    createdBy: params.createdBy,
    checkedInStudents: [],
  };

  writeSessions([session, ...sessions]);
  return session;
}

export function getActiveAttendanceSessions(now = Date.now()): AttendanceSession[] {
  const sessions = readSessions();
  const active = sessions.filter((s) => s.expiresAt === null || s.expiresAt > now);
  if (active.length !== sessions.length) {
    writeSessions(active);
  }
  return active;
}

export function closeAttendanceSession(sessionId: string): void {
  const sessions = readSessions().filter((s) => s.id !== sessionId);
  writeSessions(sessions);
}

export function checkInWithSessionCode(params: {
  code: string;
  studentId: string;
  studentName: string;
  studentNameAr: string;
}): CheckInResult {
  const normalizedCode = params.code.trim().toUpperCase();
  if (!normalizedCode) {
    return { ok: false, reason: 'invalid' };
  }

  const now = Date.now();
  const sessions = readSessions();
  const idx = sessions.findIndex(
    (s) => s.code.toUpperCase() === normalizedCode
  );

  if (idx === -1) {
    return { ok: false, reason: 'invalid' };
  }

  const target = sessions[idx];
  if (target.expiresAt !== null && target.expiresAt <= now) {
    return { ok: false, reason: 'expired' };
  }

  const already = target.checkedInStudents.some(
    (entry) => entry.studentId === params.studentId
  );
  if (already) {
    return { ok: false, reason: 'already_checked_in' };
  }

  const updatedSession: AttendanceSession = {
    ...target,
    checkedInStudents: [
      {
        studentId: params.studentId,
        studentName: params.studentName,
        studentNameAr: params.studentNameAr,
        checkedInAt: new Date(now).toISOString(),
      },
      ...target.checkedInStudents,
    ],
  };

  const nextSessions = [...sessions];
  nextSessions[idx] = updatedSession;
  writeSessions(nextSessions);

  return { ok: true, session: updatedSession };
}

export function hasStudentCheckedInCourse(
  courseCode: string,
  studentId: string
): boolean {
  const sessions = getActiveAttendanceSessions();
  return sessions.some(
    (s) =>
      s.courseCode === courseCode &&
      s.checkedInStudents.some((entry) => entry.studentId === studentId)
  );
}

export function getStudentCourseCheckInTypes(
  courseCode: string,
  studentId: string
): AttendanceSessionType[] {
  const sessions = getActiveAttendanceSessions();
  const types = new Set<AttendanceSessionType>();
  sessions.forEach((s) => {
    if (
      s.courseCode === courseCode &&
      s.checkedInStudents.some((entry) => entry.studentId === studentId)
    ) {
      types.add(s.sessionType);
    }
  });
  return Array.from(types);
}

export function getCourseQrCheckInMap(
  courseCode: string
): Record<string, AttendanceSessionType> {
  const sessions = getActiveAttendanceSessions();
  const result: Record<string, AttendanceSessionType> = {};
  sessions.forEach((s) => {
    if (s.courseCode !== courseCode) return;
    s.checkedInStudents.forEach((entry) => {
      result[entry.studentId] = s.sessionType;
    });
  });
  return result;
}


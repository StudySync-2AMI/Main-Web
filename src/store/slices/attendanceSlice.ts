import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type AttendanceSessionType = 'lecture' | 'lab' | 'section';

export interface AttendanceCheckInEntry {
  studentId: string;
  studentName: string;
  studentNameAr: string;
  checkedInAt: string;
}

export interface AttendanceSession {
  id: string;
  courseCode: string;
  courseTitle: string;
  courseTitleAr: string;
  sessionType: AttendanceSessionType;
  sectionLabel: string;
  code: string;
  createdAt: number;
  expiresAt: number | null;
  createdBy: string;
  checkedInStudents: AttendanceCheckInEntry[];
}

export function generateSessionCode(
  courseCode: string,
  sessionType: AttendanceSessionType
): string {
  const prefix = courseCode.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  const typeTag =
    sessionType === 'lab' ? 'LAB' : sessionType === 'section' ? 'SEC' : 'LEC';
  const suffix = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${typeTag}-${suffix}`;
}

export function getActiveSessionsFromList(
  sessions: AttendanceSession[],
  now = Date.now()
): AttendanceSession[] {
  return sessions.filter((s) => s.expiresAt === null || s.expiresAt > now);
}

export function getStudentCourseCheckInTypesFromList(
  sessions: AttendanceSession[],
  courseCode: string,
  studentId: string
): AttendanceSessionType[] {
  const types = new Set<AttendanceSessionType>();
  getActiveSessionsFromList(sessions).forEach((s) => {
    if (
      s.courseCode === courseCode &&
      s.checkedInStudents.some((entry) => entry.studentId === studentId)
    ) {
      types.add(s.sessionType);
    }
  });
  return Array.from(types);
}

export function getCourseQrCheckInMapFromList(
  sessions: AttendanceSession[],
  courseCode: string
): Record<string, AttendanceSessionType> {
  const result: Record<string, AttendanceSessionType> = {};
  getActiveSessionsFromList(sessions).forEach((s) => {
    if (s.courseCode !== courseCode) return;
    s.checkedInStudents.forEach((entry) => {
      result[entry.studentId] = s.sessionType;
    });
  });
  return result;
}

export const ATTENDANCE_STORAGE_KEY = 'studysync_live_attendance_sessions_v1';

function loadSessions(): AttendanceSession[] {
  try {
    const raw = localStorage.getItem(ATTENDANCE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

interface AttendanceState {
  sessions: AttendanceSession[];
}

const initialState: AttendanceState = {
  sessions: loadSessions(),
};

const attendanceSlice = createSlice({
  name: 'attendance',
  initialState,
  reducers: {
    startSession(
      state,
      action: PayloadAction<{
        courseCode: string;
        courseTitle: string;
        courseTitleAr: string;
        sessionType: AttendanceSessionType;
        sectionLabel: string;
        durationMinutes: number | null;
        createdBy: string;
      }>
    ) {
      const p = action.payload;
      const now = Date.now();
      state.sessions = state.sessions.filter(
        (s) =>
          !(
            s.courseCode === p.courseCode &&
            s.sessionType === p.sessionType &&
            (s.expiresAt === null || s.expiresAt > now)
          )
      );
      const validMinutes =
        p.durationMinutes !== null && p.durationMinutes > 0
          ? p.durationMinutes
          : null;
      state.sessions.unshift({
        id: `att-${now}-${Math.floor(Math.random() * 1000)}`,
        courseCode: p.courseCode,
        courseTitle: p.courseTitle,
        courseTitleAr: p.courseTitleAr,
        sessionType: p.sessionType,
        sectionLabel: p.sectionLabel.trim(),
        code: generateSessionCode(p.courseCode, p.sessionType),
        createdAt: now,
        expiresAt: validMinutes !== null ? now + validMinutes * 60 * 1000 : null,
        createdBy: p.createdBy,
        checkedInStudents: [],
      });
    },
    closeSession(state, action: PayloadAction<string>) {
      state.sessions = state.sessions.filter((s) => s.id !== action.payload);
    },
    checkInStudent(
      state,
      action: PayloadAction<{
        sessionId: string;
        studentId: string;
        studentName: string;
        studentNameAr: string;
      }>
    ) {
      const s = state.sessions.find((x) => x.id === action.payload.sessionId);
      if (
        s &&
        !s.checkedInStudents.some((st) => st.studentId === action.payload.studentId)
      ) {
        s.checkedInStudents.unshift({
          studentId: action.payload.studentId,
          studentName: action.payload.studentName,
          studentNameAr: action.payload.studentNameAr,
          checkedInAt: new Date().toISOString(),
        });
      }
    },
    resetAttendance(state) {
      state.sessions = [];
    },
  },
});

export const { startSession, closeSession, checkInStudent, resetAttendance } =
  attendanceSlice.actions;
export default attendanceSlice.reducer;


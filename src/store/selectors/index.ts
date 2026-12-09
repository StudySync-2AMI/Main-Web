import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../index';
import { selectEnrolledCoursesList } from '../slices/enrollmentSlice';
import { getActiveSessionsFromList } from '../slices/attendanceSlice';

const selectEnrollmentState = (state: RootState) => state.enrollment;
const selectCoursesFeedState = (state: RootState) => state.coursesFeed;
const selectAttendanceState = (state: RootState) => state.attendance;
const selectVaultState = (state: RootState) => state.vault;

export const selectEnrolledCodes = createSelector(
  [selectEnrollmentState],
  (enrollment) => enrollment.enrolledCodes
);

export const selectEnrolledCourses = createSelector(
  [selectEnrolledCodes],
  (enrolledCodes) => selectEnrolledCoursesList(enrolledCodes)
);

export const selectPendingJoinRequests = createSelector(
  [selectEnrollmentState],
  (enrollment) =>
    enrollment.joinRequests.filter((req) => req.status === 'pending')
);

export const selectAllMaterials = createSelector(
  [selectCoursesFeedState],
  (feed) => feed.materials
);

export const selectAllBroadcasts = createSelector(
  [selectCoursesFeedState],
  (feed) => feed.broadcasts
);

export const selectAllVaultItems = createSelector(
  [selectVaultState],
  (vault) => vault.items
);

export const selectActiveAttendanceSessions = createSelector(
  [selectAttendanceState],
  (attendance) => getActiveSessionsFromList(attendance.sessions)
);


import { configureStore, Middleware } from '@reduxjs/toolkit';
import sessionReducer, { ROLE_STORAGE_KEY } from './slices/sessionSlice';
import enrollmentReducer, {
  ENROLLED_STORAGE_KEY,
  REQUESTS_STORAGE_KEY,
} from './slices/enrollmentSlice';
import coursesFeedReducer, {
  BROADCASTS_STORAGE_KEY,
  MATERIALS_STORAGE_KEY,
} from './slices/coursesFeedSlice';
import attendanceReducer, {
  ATTENDANCE_STORAGE_KEY,
} from './slices/attendanceSlice';
import vaultReducer, { VAULT_STORAGE_KEY } from './slices/vaultSlice';
import feedbackReducer, { FEEDBACK_STORAGE_KEY } from './slices/feedbackSlice';
import tracksReducer, { TRACKS_STORAGE_KEY } from './slices/tracksSlice';
import settingsReducer, { SETTINGS_STORAGE_KEY } from './slices/settingsSlice';

const persistenceMiddleware: Middleware = (storeApi) => (next) => (action) => {
  const result = next(action);
  const state = storeApi.getState();
  try {
    if (state.session.isAuthenticated) {
      localStorage.setItem(ROLE_STORAGE_KEY, state.session.role);
    } else {
      localStorage.removeItem(ROLE_STORAGE_KEY);
    }
    localStorage.setItem(
      ENROLLED_STORAGE_KEY,
      JSON.stringify(state.enrollment.enrolledCodes)
    );
    localStorage.setItem(
      REQUESTS_STORAGE_KEY,
      JSON.stringify(state.enrollment.joinRequests)
    );
    localStorage.setItem(
      MATERIALS_STORAGE_KEY,
      JSON.stringify(state.coursesFeed.materials)
    );
    localStorage.setItem(
      BROADCASTS_STORAGE_KEY,
      JSON.stringify(state.coursesFeed.broadcasts)
    );
    localStorage.setItem(
      ATTENDANCE_STORAGE_KEY,
      JSON.stringify(state.attendance.sessions)
    );
    localStorage.setItem(VAULT_STORAGE_KEY, JSON.stringify(state.vault.items));
    localStorage.setItem(
      FEEDBACK_STORAGE_KEY,
      JSON.stringify(state.feedback.items)
    );
    localStorage.setItem(TRACKS_STORAGE_KEY, JSON.stringify(state.tracks));
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(state.settings));
  } catch {
    // Ignore storage quota or restricted-mode errors
  }
  return result;
};

export const store = configureStore({
  reducer: {
    session: sessionReducer,
    enrollment: enrollmentReducer,
    coursesFeed: coursesFeedReducer,
    attendance: attendanceReducer,
    vault: vaultReducer,
    feedback: feedbackReducer,
    tracks: tracksReducer,
    settings: settingsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(persistenceMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;


import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type UserRole = 'student' | 'professor' | 'ta' | 'it_admin';

export const ROLE_STORAGE_KEY = 'studysync_active_role';

function loadInitialRole(): UserRole {
  try {
    const saved = localStorage.getItem(ROLE_STORAGE_KEY);
    if (
      saved === 'professor' ||
      saved === 'ta' ||
      saved === 'student' ||
      saved === 'it_admin'
    ) {
      return saved;
    }
  } catch {
    // ignore
  }
  return 'student';
}

interface SessionState {
  role: UserRole;
  isAuthenticated: boolean;
}

const initialState: SessionState = {
  role: loadInitialRole(),
  isAuthenticated: Boolean(
    typeof window !== 'undefined' && localStorage.getItem(ROLE_STORAGE_KEY)
  ),
};

const sessionSlice = createSlice({
  name: 'session',
  initialState,
  reducers: {
    setRole(state, action: PayloadAction<UserRole>) {
      state.role = action.payload;
      state.isAuthenticated = true;
    },
    signOut(state) {
      state.role = 'student';
      state.isAuthenticated = false;
    },
  },
});

export const { setRole, signOut } = sessionSlice.actions;
export default sessionSlice.reducer;


import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface AppUserSettings {
  pushNotifications: boolean;
  emailDigest: boolean;
  examReminders: boolean;
  showCoursesPublicly: boolean;
  compactTables: boolean;
  twoFactorEnabled: boolean;
}

export const SETTINGS_STORAGE_KEY = 'studysync_user_settings_v1';

const DEFAULT_SETTINGS: AppUserSettings = {
  pushNotifications: true,
  emailDigest: true,
  examReminders: true,
  showCoursesPublicly: true,
  compactTables: false,
  twoFactorEnabled: false,
};

function loadSettings(): AppUserSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

const settingsSlice = createSlice({
  name: 'settings',
  initialState: loadSettings(),
  reducers: {
    toggleSetting(state, action: PayloadAction<keyof AppUserSettings>) {
      state[action.payload] = !state[action.payload];
    },
    resetSettings() {
      return DEFAULT_SETTINGS;
    },
  },
});

export const { toggleSetting, resetSettings } = settingsSlice.actions;
export default settingsSlice.reducer;


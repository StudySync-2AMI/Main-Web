export interface AppUserSettings {
  pushNotifications: boolean;
  emailDigest: boolean;
  examReminders: boolean;
  showCoursesPublicly: boolean;
  compactTables: boolean;
  twoFactorEnabled: boolean;
}

const STORAGE_KEY = 'studysync_user_settings_v1';

const DEFAULT_SETTINGS: AppUserSettings = {
  pushNotifications: true,
  emailDigest: true,
  examReminders: true,
  showCoursesPublicly: true,
  compactTables: false,
  twoFactorEnabled: false,
};

export function getAppUserSettings(): AppUserSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveAppUserSettings(next: AppUserSettings): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
}


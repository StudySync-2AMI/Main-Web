import React, { useState } from 'react';
import { Bell, Globe, Lock, RotateCcw, ShieldCheck, Sliders } from 'lucide-react';
import { useTranslation } from '../LanguageContext';
import { useRole } from '../RoleContext';
import { ThemeToggle } from '../ui/ThemeToggle';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
  AppUserSettings,
  resetSettings,
  toggleSetting as toggleSettingAction,
} from '../../store/slices/settingsSlice';
import {
  resetTracks,
  TrackAlertScope,
  TrackPreferences,
  updateTrackPrefs,
} from '../../store/slices/tracksSlice';
import { resetEnrollment } from '../../store/slices/enrollmentSlice';
import { resetCoursesFeed } from '../../store/slices/coursesFeedSlice';
import { resetAttendance } from '../../store/slices/attendanceSlice';
import { resetVault } from '../../store/slices/vaultSlice';
import { resetFeedback } from '../../store/slices/feedbackSlice';

export const SettingsPage: React.FC = () => {
  const { t } = useTranslation('campus');
  const { role } = useRole();
  const dispatch = useAppDispatch();

  const settings = useAppSelector((s) => s.settings);
  const trackPrefs = useAppSelector((s) => s.tracks);
  const [savedNotice, setSavedNotice] = useState(false);

  const toggleSetting = (key: keyof AppUserSettings) => {
    dispatch(toggleSettingAction(key));
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  const handleUpdateTrackPrefs = (patch: Partial<TrackPreferences>) => {
    dispatch(updateTrackPrefs(patch));
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  const resetDemoData = () => {
    dispatch(resetEnrollment());
    dispatch(resetCoursesFeed());
    dispatch(resetAttendance());
    dispatch(resetVault());
    dispatch(resetFeedback());
    dispatch(resetTracks());
    dispatch(resetSettings());
    localStorage.removeItem('studysync_home_tasks_v1');
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#f8fafc]">
      <div className="max-w-4xl mx-auto space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {t('ui.shared_pages_Settings.title')}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {t('ui.shared_pages_Settings.subtitle')}
            </p>
          </div>
          {savedNotice && (
            <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
              {t('ui.shared_pages_Settings.saved')}
            </span>
          )}
        </div>

        {/* Appearance & Language */}
        <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-4">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Globe className="w-4 h-4 text-blue-600" />
            <span>{t('ui.shared_pages_Settings.appearance_language')}</span>
          </h2>

          <div className="divide-y divide-slate-100 text-xs">
            <div className="py-3 flex items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-slate-900">
                  {t('ui.shared_pages_Settings.theme_mode')}
                </p>
                <p className="text-slate-500">
                  {t('ui.shared_pages_Settings.theme_mode_desc')}
                </p>
              </div>
              <ThemeToggle className="w-9 h-9 rounded-xl" />
            </div>

            <div className="py-3 flex items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-slate-900">
                  {t('ui.shared_pages_Settings.language_label')}
                </p>
                <p className="text-slate-500">
                  {t('ui.shared_pages_Settings.language_desc')}
                </p>
              </div>
              <LanguageSwitcher />
            </div>
          </div>
        </section>

        {/* Notifications & Alerts */}
        <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-4">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Bell className="w-4 h-4 text-blue-600" />
            <span>{t('ui.shared_pages_Settings.notifications_section')}</span>
          </h2>

          <div className="divide-y divide-slate-100 text-xs">
            {(
              [
                {
                  key: 'pushNotifications',
                  title: t('ui.shared_pages_Settings.push_notifications'),
                  desc: t('ui.shared_pages_Settings.push_notifications_desc'),
                },
                {
                  key: 'examReminders',
                  title: t('ui.shared_pages_Settings.exam_reminders'),
                  desc: t('ui.shared_pages_Settings.exam_reminders_desc'),
                },
                {
                  key: 'emailDigest',
                  title: t('ui.shared_pages_Settings.email_digest'),
                  desc: t('ui.shared_pages_Settings.email_digest_desc'),
                },
              ] as const
            ).map((row) => (
              <div key={row.key} className="py-3 flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-900">{row.title}</p>
                  <p className="text-slate-500">{row.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleSetting(row.key)}
                  className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer ${
                    settings[row.key] ? 'bg-blue-600' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      settings[row.key] ? 'translate-x-5 rtl:-translate-x-5' : ''
                    }`}
                  />
                </button>
              </div>
            ))}

            {role === 'student' && (
              <div className="py-3 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-900">
                    {t('ui.campus_pages_Tracks.alerts_title')}
                  </p>
                  <p className="text-slate-500">
                    {t('ui.campus_pages_Tracks.alerts_subtitle')}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  {(['all', 'courses', 'trainings'] as TrackAlertScope[]).map((scope) => (
                    <button
                      key={scope}
                      type="button"
                      onClick={() =>
                        handleUpdateTrackPrefs({ alertScope: scope, alertsEnabled: true })
                      }
                      className={`px-2.5 py-1 rounded-lg border font-semibold capitalize cursor-pointer ${
                        trackPrefs.alertScope === scope && trackPrefs.alertsEnabled
                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                          : 'bg-slate-50 text-slate-600 border-slate-200'
                      }`}
                    >
                      {scope}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Privacy & Security */}
        <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-4">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>{t('ui.shared_pages_Settings.privacy_security')}</span>
          </h2>

          <div className="divide-y divide-slate-100 text-xs">
            {(
              [
                {
                  key: 'showCoursesPublicly',
                  title: t('ui.shared_pages_Settings.show_courses'),
                  desc: t('ui.shared_pages_Settings.show_courses_desc'),
                },
                {
                  key: 'twoFactorEnabled',
                  title: t('ui.shared_pages_Settings.two_factor'),
                  desc: t('ui.shared_pages_Settings.two_factor_desc'),
                },
              ] as const
            ).map((row) => (
              <div key={row.key} className="py-3 flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-900">{row.title}</p>
                  <p className="text-slate-500">{row.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleSetting(row.key)}
                  className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer ${
                    settings[row.key] ? 'bg-emerald-600' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      settings[row.key] ? 'translate-x-5 rtl:-translate-x-5' : ''
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Workspace Maintenance */}
        <section className="bg-white border border-rose-200 rounded-2xl p-5 shadow-2xs flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center shrink-0">
              <Lock className="w-4 h-4" />
            </div>
            <div className="text-xs">
              <p className="font-bold text-slate-900">
                {t('ui.shared_pages_Settings.reset_demo_title')}
              </p>
              <p className="text-slate-500">
                {t('ui.shared_pages_Settings.reset_demo_desc')}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t('ui.shared_pages_Settings.reset_demo_btn')}</span>
          </button>
        </section>
      </div>
    </div>
  );
};


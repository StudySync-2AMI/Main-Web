import React, { useEffect, useMemo, useState } from 'react';
import {
  Bell,
  Check,
  Compass,
  ExternalLink,
  Rocket,
  Sparkles,
} from 'lucide-react';
import { useTranslation } from '../../shared/LanguageContext';
import { ArchivalStampBadge, DotGridBackground } from '../../shared/ui/AtelierPrimitives';
import {
  CAREER_TRACKS,
  CareerTrackSlug,
  getTrackPreferences,
  saveTrackPreferences,
  TRACK_PREFS_UPDATED_EVENT,
  TrackAlertScope,
  TrackPreferences,
} from '../../shared/trackPreferencesStore';

interface TrackCatalogItem {
  id: string;
  track: CareerTrackSlug;
  kind: 'course' | 'training';
  title: string;
  provider: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  url: string;
}

const TRACK_CATALOG: TrackCatalogItem[] = [
  { id: 'res-ai-1', track: 'ai_ml', kind: 'course', title: 'Deep Learning Specialization', provider: 'DeepLearning.AI', duration: '12 weeks', level: 'Intermediate', url: 'https://www.deeplearning.ai' },
  { id: 'res-ai-2', track: 'ai_ml', kind: 'training', title: 'Applied LLM Engineering Bootcamp', provider: 'Hugging Face', duration: '6 weeks', level: 'Advanced', url: 'https://huggingface.co/learn' },
  { id: 'res-fe-1', track: 'frontend', kind: 'course', title: 'Modern React & TypeScript Architecture', provider: 'React Docs / Scrimba', duration: '8 weeks', level: 'Intermediate', url: 'https://react.dev' },
  { id: 'res-be-1', track: 'backend', kind: 'course', title: 'Designing Data-Intensive APIs', provider: 'MIT OpenCourseWare', duration: '10 weeks', level: 'Advanced', url: 'https://ocw.mit.edu' },
  { id: 'res-fs-1', track: 'fullstack', kind: 'training', title: 'Full-Stack Production Internship Track', provider: 'ITI / MCIT Egypt', duration: '12 weeks', level: 'Intermediate', url: 'https://iti.gov.eg' },
  { id: 'res-mob-1', track: 'mobile', kind: 'course', title: 'Flutter State Management & Clean Architecture', provider: 'Flutter Dev', duration: '6 weeks', level: 'Intermediate', url: 'https://flutter.dev' },
  { id: 'res-ds-1', track: 'data_science', kind: 'course', title: 'Statistical Learning & Pandas Mastery', provider: 'Kaggle Learn', duration: '5 weeks', level: 'Beginner', url: 'https://www.kaggle.com/learn' },
  { id: 'res-de-1', track: 'data_engineering', kind: 'course', title: 'Apache Spark & Lakehouse Pipelines', provider: 'Databricks Academy', duration: '8 weeks', level: 'Intermediate', url: 'https://www.databricks.com' },
  { id: 'res-sec-1', track: 'cybersecurity', kind: 'training', title: 'OWASP Web Security & Pentesting Lab', provider: 'PortSwigger Academy', duration: '8 weeks', level: 'Intermediate', url: 'https://portswigger.net/web-security' },
  { id: 'res-cld-1', track: 'cloud_devops', kind: 'course', title: 'Containers, Kubernetes & CI/CD Pipelines', provider: 'CNCF / CloudSkills', duration: '7 weeks', level: 'Intermediate', url: 'https://www.cncf.io' },
  { id: 'res-iot-1', track: 'embedded_iot', kind: 'course', title: 'Embedded C, FreeRTOS & STM32 Firmware', provider: 'ARM Education', duration: '9 weeks', level: 'Intermediate', url: 'https://www.arm.com' },
  { id: 'res-gme-1', track: 'game_dev', kind: 'course', title: '3D Game Physics & Shaders in Unity', provider: 'Unity Learn', duration: '8 weeks', level: 'Beginner', url: 'https://learn.unity.com' },
  { id: 'res-net-1', track: 'networking', kind: 'training', title: 'CCNA Routing & Switching Intensive', provider: 'Cisco NetAcad', duration: '10 weeks', level: 'Beginner', url: 'https://www.netacad.com' },
  { id: 'res-ux-1', track: 'ui_ux', kind: 'course', title: 'Design Systems & Figma Prototyping', provider: 'Google UX', duration: '6 weeks', level: 'Beginner', url: 'https://grow.google' },
  { id: 'res-qa-1', track: 'qa_testing', kind: 'course', title: 'End-to-End Playwright & API Test Automation', provider: 'TestAutomationU', duration: '5 weeks', level: 'Intermediate', url: 'https://testautomationu.applitools.com' },
  { id: 'res-cp-1', track: 'problem_solving', kind: 'training', title: 'ICPC Graph Theory & Dynamic Programming', provider: 'Codeforces EDU', duration: '12 weeks', level: 'Advanced', url: 'https://codeforces.com/edu/courses' },
];

export const CareerTrackPage: React.FC = () => {
  const { t, language } = useTranslation('campus');
  const isAr = language === 'ar';

  const [prefs, setPrefs] = useState<TrackPreferences>(() => getTrackPreferences());
  const [viewedTrack, setViewedTrack] = useState<CareerTrackSlug>(prefs.primaryTrack);
  const [kindFilter, setKindFilter] = useState<'all' | 'course' | 'training'>('all');

  useEffect(() => {
    const sync = () => setPrefs(getTrackPreferences());
    window.addEventListener(TRACK_PREFS_UPDATED_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(TRACK_PREFS_UPDATED_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const updatePrefs = (patch: Partial<TrackPreferences>) => {
    const next = { ...prefs, ...patch };
    setPrefs(next);
    saveTrackPreferences(next);
  };

  const activeMeta = useMemo(
    () => CAREER_TRACKS.find((tr) => tr.slug === viewedTrack) || CAREER_TRACKS[0],
    [viewedTrack]
  );

  const visibleResources = useMemo(() => {
    const byTrack = TRACK_CATALOG.filter((r) => r.track === viewedTrack);
    if (kindFilter === 'all') return byTrack;
    return byTrack.filter((r) => r.kind === kindFilter);
  }, [viewedTrack, kindFilter]);

  const toggleEnroll = (id: string) => {
    const exists = prefs.enrolledResourceIds.includes(id);
    updatePrefs({
      enrolledResourceIds: exists
        ? prefs.enrolledResourceIds.filter((x) => x !== id)
        : [...prefs.enrolledResourceIds, id],
    });
  };

  const isPrimary = prefs.primaryTrack === viewedTrack;

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#f8fafc]">
      <div className="max-w-6xl mx-auto space-y-5">
        {/* Horizontal 15-Track Selector */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {CAREER_TRACKS.map((tr) => {
            const active = tr.slug === viewedTrack;
            const count = TRACK_CATALOG.filter((r) => r.track === tr.slug).length;
            return (
              <button
                key={tr.slug}
                type="button"
                onClick={() => setViewedTrack(tr.slug)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                  active
                    ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                <span>{isAr ? tr.titleAr : tr.title}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.2 rounded ${
                    active ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Dot-Grid Track Hero Card */}
        <DotGridBackground className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <ArchivalStampBadge label={activeMeta.codeTag} tone="oxford" />
                {isPrimary && (
                  <ArchivalStampBadge
                    label={t('ui.campus_pages_Tracks.active_track')}
                    tone="sage"
                  />
                )}
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                {isAr ? activeMeta.titleAr : activeMeta.title}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600">
                {isAr ? activeMeta.subtitleAr : activeMeta.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                const selected = prefs.selectedTracks.includes(viewedTrack)
                  ? prefs.selectedTracks
                  : [...prefs.selectedTracks, viewedTrack];
                updatePrefs({ primaryTrack: viewedTrack, selectedTracks: selected });
              }}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0 self-start sm:self-auto ${
                isPrimary
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-900 hover:bg-slate-800 text-white'
              }`}
            >
              {isPrimary ? <Check className="w-3.5 h-3.5" /> : <Compass className="w-3.5 h-3.5" />}
              <span>
                {isPrimary
                  ? t('ui.campus_pages_Tracks.active_track')
                  : t('ui.campus_pages_Tracks.set_active_track')}
              </span>
            </button>
          </div>
        </DotGridBackground>

        {/* Alert Preferences + Startup Grant Highlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Bell className="w-4 h-4 text-blue-600 shrink-0" />
              <div>
                <p className="text-xs font-bold text-slate-900">
                  {t('ui.campus_pages_Tracks.alerts_title')}
                </p>
                <p className="text-[11px] text-slate-500">
                  {t('ui.campus_pages_Tracks.alerts_subtitle')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {(['all', 'courses', 'trainings'] as TrackAlertScope[]).map((scope) => (
                <button
                  key={scope}
                  type="button"
                  onClick={() => updatePrefs({ alertScope: scope, alertsEnabled: true })}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border cursor-pointer capitalize ${
                    prefs.alertScope === scope && prefs.alertsEnabled
                      ? 'bg-blue-50 text-blue-700 border-blue-200'
                      : 'bg-slate-50 text-slate-600 border-slate-200'
                  }`}
                >
                  {scope}
                </button>
              ))}
            </div>
          </div>

          <a
            href="https://www.isf.org.eg"
            target="_blank"
            rel="noopener noreferrer"
            className="lg:col-span-5 bg-amber-50/70 border border-amber-200 hover:border-amber-300 rounded-2xl p-4 flex items-center justify-between gap-3 transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
                <Rocket className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-amber-950 truncate">
                  {t('ui.campus_pages_Tracks.isf_grant_title')}
                </p>
                <p className="text-[11px] text-amber-800 truncate">
                  {t('ui.campus_pages_Tracks.isf_grant_desc')}
                </p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-amber-700 shrink-0" />
          </a>
        </div>

        {/* Resource Filter + Catalog */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="inline-flex p-1 bg-slate-200/75 rounded-xl text-xs font-semibold">
            {(
              [
                { id: 'all', label: t('ui.campus_components_Vault.filter_all') },
                { id: 'course', label: t('ui.campus_pages_Tracks.courses_filter') },
                { id: 'training', label: t('ui.campus_pages_Tracks.trainings_filter') },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setKindFilter(f.id)}
                className={`px-3 py-1.5 rounded-lg cursor-pointer ${
                  kindFilter === f.id ? 'bg-white text-slate-900 shadow-2xs font-bold' : 'text-slate-600'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleResources.map((res) => {
            const joined = prefs.enrolledResourceIds.includes(res.id);
            return (
              <div
                key={res.id}
                className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs border-l-4 border-l-blue-600 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <ArchivalStampBadge
                      label={res.kind}
                      tone={res.kind === 'course' ? 'oxford' : 'sage'}
                    />
                    <span className="font-mono text-[11px] font-semibold text-slate-500">
                      {res.duration} · {res.level}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">{res.title}</h3>
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>{res.provider}</span>
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs">
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:underline"
                  >
                    <span>{t('ui.campus_pages_Tracks.open_resource')}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => toggleEnroll(res.id)}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg font-bold cursor-pointer ${
                      joined
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    {joined && <Check className="w-3.5 h-3.5" />}
                    <span>
                      {joined
                        ? t('ui.campus_pages_Tracks.joined')
                        : t('ui.campus_pages_Tracks.join_track_btn')}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

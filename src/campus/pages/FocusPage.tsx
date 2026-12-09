import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  SlidersHorizontal,
  Volume2,
} from 'lucide-react';
import { useTranslation } from '../../shared/LanguageContext';
import { sampleCourses } from '../data/mockData';
import { ArchivalStampBadge } from '../../shared/ui/AtelierPrimitives';

type FocusMode = 'pomodoro' | 'deep_work' | 'ultradian' | 'flowtime' | 'custom';
type FocusPhase = 'focus' | 'short_break' | 'long_break';
type AmbientSound = 'none' | 'rain' | 'library' | 'cafe' | 'waves';

const MODE_CONFIG: Record<
  FocusMode,
  { focusMin: number; breakMin: number; rounds: number }
> = {
  pomodoro: { focusMin: 25, breakMin: 5, rounds: 4 },
  deep_work: { focusMin: 50, breakMin: 10, rounds: 3 },
  ultradian: { focusMin: 90, breakMin: 20, rounds: 2 },
  flowtime: { focusMin: 0, breakMin: 5, rounds: 1 },
  custom: { focusMin: 30, breakMin: 5, rounds: 4 },
};

export const FocusPage: React.FC = () => {
  const { t } = useTranslation('campus');

  const [mode, setMode] = useState<FocusMode>('pomodoro');
  const [phase, setPhase] = useState<FocusPhase>('focus');
  const [customFocusMin, setCustomFocusMin] = useState(30);
  const [customBreakMin, setCustomBreakMin] = useState(5);
  const [customRounds, setCustomRounds] = useState(4);

  const [currentRound, setCurrentRound] = useState(1);
  const [isRunning, setIsRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [flowSeconds, setFlowSeconds] = useState(0);

  const [courseCode, setCourseCode] = useState(sampleCourses[0].code);
  const [ambient, setAmbient] = useState<AmbientSound>('none');
  const [zenMode, setZenMode] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [completedBanner, setCompletedBanner] = useState(false);

  const totalRounds = mode === 'custom' ? customRounds : MODE_CONFIG[mode].rounds;
  const focusDurationSec =
    (mode === 'custom' ? customFocusMin : MODE_CONFIG[mode].focusMin) * 60;
  const breakDurationSec =
    (mode === 'custom' ? customBreakMin : MODE_CONFIG[mode].breakMin) * 60;

  useEffect(() => {
    if (!isRunning) return;
    const id = window.setInterval(() => {
      if (mode === 'flowtime' && phase === 'focus') {
        setFlowSeconds((s) => s + 1);
        return;
      }
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          if (phase === 'focus') {
            if (currentRound >= totalRounds) {
              setCompletedBanner(true);
              return 0;
            }
            setPhase('short_break');
            return breakDurationSec;
          } else {
            setCurrentRound((r) => r + 1);
            setPhase('focus');
            return focusDurationSec;
          }
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [isRunning, mode, phase, currentRound, totalRounds, focusDurationSec, breakDurationSec]);

  const selectMode = (next: FocusMode) => {
    setMode(next);
    setIsRunning(false);
    setPhase('focus');
    setCurrentRound(1);
    setCompletedBanner(false);
    setFlowSeconds(0);
    const mins = next === 'custom' ? customFocusMin : MODE_CONFIG[next].focusMin;
    setSecondsLeft(mins * 60);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setPhase('focus');
    setCurrentRound(1);
    setCompletedBanner(false);
    setFlowSeconds(0);
    setSecondsLeft(focusDurationSec);
  };

  const skipPhase = () => {
    setIsRunning(false);
    if (phase === 'focus') {
      if (currentRound >= totalRounds) {
        setCompletedBanner(true);
        setSecondsLeft(0);
      } else {
        setPhase('short_break');
        setSecondsLeft(breakDurationSec);
      }
    } else {
      setCurrentRound((r) => r + 1);
      setPhase('focus');
      setSecondsLeft(focusDurationSec);
    }
  };

  const displaySec = mode === 'flowtime' && phase === 'focus' ? flowSeconds : secondsLeft;
  const mm = String(Math.floor(displaySec / 60)).padStart(2, '0');
  const ss = String(displaySec % 60).padStart(2, '0');

  const phaseTotal =
    phase === 'focus'
      ? Math.max(1, focusDurationSec)
      : Math.max(1, breakDurationSec);
  const progress =
    mode === 'flowtime' && phase === 'focus'
      ? (flowSeconds % 60) / 60
      : 1 - secondsLeft / phaseTotal;

  const radius = 96;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - Math.max(0, Math.min(1, progress)));

  return (
    <div
      className={`flex-1 overflow-y-auto p-4 sm:p-6 transition-colors ${
        zenMode ? 'bg-slate-950 text-white' : 'bg-[#f8fafc]'
      }`}
    >
      <div className="max-w-4xl mx-auto space-y-5">
        {!zenMode && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                {t('ui.campus_pages_Focus.title')}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                {t('ui.campus_pages_Focus.subtitle')}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={courseCode}
                onChange={(e) => setCourseCode(e.target.value)}
                className="h-9 px-3 bg-white border border-slate-200 rounded-xl text-xs font-mono font-bold text-slate-800"
              >
                {sampleCourses.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setShowSettings((v) => !v)}
                className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 cursor-pointer"
                title={t('ui.campus_pages_Focus.custom_settings')}
              >
                <SlidersHorizontal className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setZenMode(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>{t('ui.campus_pages_Focus.zen_mode')}</span>
              </button>
            </div>
          </div>
        )}

        {zenMode && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setZenMode(false)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 text-slate-200 text-xs font-semibold cursor-pointer"
            >
              <Minimize2 className="w-3.5 h-3.5" />
              <span>{t('ui.campus_pages_Focus.exit_zen')}</span>
            </button>
          </div>
        )}

        {!zenMode && (
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'pomodoro', label: 'Pomodoro (25/5)' },
                { id: 'deep_work', label: 'Deep Work (50/10)' },
                { id: 'ultradian', label: 'Ultradian (90/20)' },
                { id: 'flowtime', label: 'Flowtime' },
                { id: 'custom', label: t('ui.campus_pages_Focus.mode_custom') },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => selectMode(m.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                  mode === m.id
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        )}

        {showSettings && !zenMode && (
          <div className="bg-white border border-slate-200 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <label className="space-y-1">
              <span className="font-semibold text-slate-700">
                {t('ui.campus_pages_Focus.focus_minutes')}: {customFocusMin}m
              </span>
              <input
                type="range"
                min={5}
                max={120}
                step={5}
                value={customFocusMin}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setCustomFocusMin(v);
                  setMode('custom');
                  setSecondsLeft(v * 60);
                  setIsRunning(false);
                }}
                className="w-full"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-slate-700">
                {t('ui.campus_pages_Focus.break_minutes')}: {customBreakMin}m
              </span>
              <input
                type="range"
                min={1}
                max={30}
                value={customBreakMin}
                onChange={(e) => {
                  setCustomBreakMin(Number(e.target.value));
                  setMode('custom');
                }}
                className="w-full"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-slate-700">
                {t('ui.campus_pages_Focus.rounds')}: {customRounds}
              </span>
              <input
                type="range"
                min={1}
                max={8}
                value={customRounds}
                onChange={(e) => {
                  setCustomRounds(Number(e.target.value));
                  setMode('custom');
                }}
                className="w-full"
              />
            </label>
          </div>
        )}

        {/* Dual-Ring Timer Dial */}
        <div
          className={`rounded-3xl p-8 flex flex-col items-center justify-center gap-5 border ${
            zenMode
              ? 'bg-slate-900 border-slate-800'
              : 'bg-white border-slate-200 shadow-xs'
          }`}
        >
          <div className="flex items-center gap-2">
            <ArchivalStampBadge
              label={
                phase === 'focus'
                  ? t('ui.campus_pages_Focus.phase_focus')
                  : t('ui.campus_pages_Focus.phase_break')
              }
              tone={phase === 'focus' ? 'oxford' : 'sage'}
            />
            <span className="font-mono text-xs font-bold text-slate-500">
              {courseCode}
            </span>
          </div>

          <div className="relative w-56 h-56 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 220 220">
              <circle
                cx="110"
                cy="110"
                r={radius}
                fill="none"
                stroke={zenMode ? '#1e293b' : '#e2e8f0'}
                strokeWidth="10"
              />
              <circle
                cx="110"
                cy="110"
                r={radius}
                fill="none"
                stroke={phase === 'focus' ? '#2563eb' : '#059669'}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                className="transition-all duration-500"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span
                className={`font-mono text-4xl font-black tracking-tight ${
                  zenMode ? 'text-white' : 'text-slate-900'
                }`}
              >
                {mm}:{ss}
              </span>
              <span className="text-[11px] font-semibold text-slate-400 mt-1">
                {isRunning
                  ? t('ui.campus_pages_Focus.running')
                  : t('ui.campus_pages_Focus.ready')}
              </span>
            </div>
          </div>

          {/* Round Dots */}
          <div className="flex items-center gap-2">
            {Array.from({ length: totalRounds }).map((_, idx) => (
              <span
                key={idx}
                className={`h-2.5 rounded-full transition-all ${
                  idx + 1 === currentRound
                    ? 'w-6 bg-blue-600'
                    : idx + 1 < currentRound
                      ? 'w-2.5 bg-emerald-500'
                      : 'w-2.5 bg-slate-300'
                }`}
              />
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={resetTimer}
              className="p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer"
              aria-label="Reset timer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsRunning((r) => !r)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-sm cursor-pointer"
            >
              {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>
                {isRunning
                  ? t('ui.campus_components_Vault.pause')
                  : t('ui.campus_pages_Focus.start')}
              </span>
            </button>

            <button
              type="button"
              onClick={skipPhase}
              className="p-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer"
              aria-label="Skip phase"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>

          {completedBanner && (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{t('ui.campus_pages_Focus.session_complete')}</span>
            </div>
          )}
        </div>

        {/* Ambient Sound Selector */}
        {!zenMode && (
          <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 font-semibold text-slate-700">
              <Volume2 className="w-4 h-4 text-blue-600" />
              <span>{t('ui.campus_pages_Focus.ambient_sound')}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(['none', 'rain', 'library', 'cafe', 'waves'] as AmbientSound[]).map((snd) => (
                <button
                  key={snd}
                  type="button"
                  onClick={() => setAmbient(snd)}
                  className={`px-3 py-1 rounded-lg border font-semibold capitalize cursor-pointer ${
                    ambient === snd
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-600 border-slate-200'
                  }`}
                >
                  {snd}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CalendarPlus,
  Check,
  Lock,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { useTranslation } from '../../../shared/LanguageContext';
import { getTrackPreferences } from '../../../shared/trackPreferencesStore';
import { ArchivalStampBadge } from '../../../shared/ui/AtelierPrimitives';
import {
  AdvisorGoal,
  AdvisorProgramId,
  AdvisorTermType,
  detectScheduleClashes,
  solveBylawRecommendations,
} from '../../utils/bylawSolver';
import { ExamConductRulesModal } from './ExamConductRulesModal';
import { PostExamFeedbackModal } from './PostExamFeedbackModal';

export const AcademicAdvisorPanel: React.FC = () => {
  const { t } = useTranslation('campus');

  const [programId, setProgramId] = useState<AdvisorProgramId>('cs');
  const [term, setTerm] = useState<AdvisorTermType>('regular');
  const [goal, setGoal] = useState<AdvisorGoal>('balanced');
  const [level, setLevel] = useState(3);
  const [completedCredits, setCompletedCredits] = useState(78);
  const [passedCodes] = useState<string[]>(['CH101', 'CH102', 'MT101', 'MT102']);
  const [chosenCodes, setChosenCodes] = useState<string[]>([]);
  const [showRulesModal, setShowRulesModal] = useState(false);
  const [feedbackCourse, setFeedbackCourse] = useState<string | null>(null);
  const [importedBanner, setImportedBanner] = useState(false);

  const trackPrefs = useMemo(() => getTrackPreferences(), []);

  const solution = useMemo(
    () =>
      solveBylawRecommendations({
        programId,
        level,
        completedCredits,
        term,
        goal,
        primaryTrack: trackPrefs.primaryTrack,
        passedCodes,
        failedCodes: [],
      }),
    [programId, level, completedCredits, term, goal, trackPrefs.primaryTrack, passedCodes]
  );

  const chosenCredits = useMemo(
    () =>
      solution.eligible
        .filter((r) => chosenCodes.includes(r.course.course_code))
        .reduce((acc, r) => acc + (r.course.credit_hours ?? 0), 0),
    [solution.eligible, chosenCodes]
  );

  const clashes = useMemo(
    () => detectScheduleClashes(chosenCodes, programId),
    [chosenCodes, programId]
  );

  const toggleCourse = (code: string) => {
    setChosenCodes((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const handleImportToSchedule = () => {
    try {
      localStorage.setItem(
        'studysync_advisor_imported_courses_v1',
        JSON.stringify(chosenCodes)
      );
    } catch {
      // ignore
    }
    setImportedBanner(true);
    window.setTimeout(() => setImportedBanner(false), 3000);
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-5 bg-[#f8fafc] space-y-4">
      <div className="max-w-5xl mx-auto space-y-4">
        {/* Controls Header */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <ArchivalStampBadge label="SCU BYLAW SOLVER" tone="oxford" />
                <ArchivalStampBadge label={`${completedCredits} / 146 CH`} tone="sage" />
              </div>
              <h2 className="text-base font-extrabold text-slate-900 mt-1">
                {t('ui.campus_components_Advisor.title')}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => setShowRulesModal(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                <span>{t('ui.campus_components_Advisor.exam_rules_btn')}</span>
              </button>
              <button
                type="button"
                onClick={() => setFeedbackCourse('CS301')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-semibold cursor-pointer"
              >
                <Star className="w-3.5 h-3.5 text-amber-600" />
                <span>{t('ui.campus_components_Advisor.rate_exam_btn')}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div>
              <label className="block font-semibold text-slate-600 mb-1">
                {t('ui.campus_components_Advisor.program_label')}
              </label>
              <select
                value={programId}
                onChange={(e) => {
                  setProgramId(e.target.value as AdvisorProgramId);
                  setChosenCodes([]);
                }}
                className="w-full h-9 px-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
              >
                <option value="cs">Computer Science (CS)</option>
                <option value="stat_cs">Statistics & CS</option>
                <option value="math">Mathematics</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-600 mb-1">
                {t('ui.campus_components_Advisor.goal_label')}
              </label>
              <select
                value={goal}
                onChange={(e) => setGoal(e.target.value as AdvisorGoal)}
                className="w-full h-9 px-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
              >
                <option value="balanced">Balanced</option>
                <option value="gpa_boost">GPA Boost</option>
                <option value="track_focus">Track Focus</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-600 mb-1">
                {t('ui.campus_components_Advisor.term_label')} · L{level}
              </label>
              <div className="flex gap-1.5">
                <select
                  value={term}
                  onChange={(e) => setTerm(e.target.value as AdvisorTermType)}
                  className="flex-1 h-9 px-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                >
                  <option value="regular">Regular</option>
                  <option value="summer">Summer (9 CH)</option>
                </select>
                <select
                  value={level}
                  onChange={(e) => setLevel(Number(e.target.value))}
                  className="w-16 h-9 px-2 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold"
                >
                  {[1, 2, 3, 4].map((lv) => (
                    <option key={lv} value={lv}>
                      L{lv}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-600 mb-1">
                {t('ui.campus_components_Advisor.credits_completed')}: {completedCredits} CH
              </label>
              <input
                type="range"
                min={0}
                max={146}
                value={completedCredits}
                onChange={(e) => setCompletedCredits(Number(e.target.value))}
                className="w-full mt-2"
              />
            </div>
          </div>

          {/* Credit Cap & Import Bar */}
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-600">
                {t('ui.campus_components_Advisor.selected_credits')}:
              </span>
              <span
                className={`font-mono font-extrabold px-2 py-0.5 rounded ${
                  chosenCredits > solution.maxCredits
                    ? 'bg-rose-50 text-rose-700 border border-rose-200'
                    : 'bg-blue-50 text-blue-700 border border-blue-200'
                }`}
              >
                {chosenCredits} / {solution.maxCredits} CH
              </span>
            </div>

            {chosenCodes.length > 0 && (
              <button
                type="button"
                onClick={handleImportToSchedule}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold cursor-pointer"
              >
                <CalendarPlus className="w-3.5 h-3.5" />
                <span>{t('ui.campus_components_Advisor.import_to_schedule')}</span>
              </button>
            )}
          </div>
        </div>

        {importedBanner && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2.5 text-xs font-bold text-emerald-800">
            {t('ui.campus_components_Advisor.imported_success')} ({chosenCodes.join(', ')})
          </div>
        )}

        {/* Clash Warnings */}
        {clashes.length > 0 && (
          <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 space-y-1.5 text-xs">
            <p className="font-bold text-rose-800 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" />
              <span>{t('ui.campus_components_Advisor.clash_detected')}</span>
            </p>
            {clashes.map((c, idx) => (
              <p key={idx} className="text-rose-700 font-mono">
                {c.courseA} ↔ {c.courseB} ({c.day} · {c.timeRange})
              </p>
            ))}
          </div>
        )}

        {/* Eligible Courses */}
        <div className="space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            {t('ui.campus_components_Advisor.eligible_courses')} ({solution.eligible.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {solution.eligible.slice(0, 12).map((item) => {
              const selected = chosenCodes.includes(item.course.course_code);
              return (
                <div
                  key={item.course.course_code}
                  className={`bg-white border rounded-2xl p-4 shadow-2xs flex flex-col justify-between gap-3 ${
                    selected ? 'border-blue-500 ring-2 ring-blue-500/15' : 'border-slate-200'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-bold text-xs px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                        {item.course.course_code}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <ArchivalStampBadge label={`${item.course.credit_hours} CH`} tone="slate" />
                        {item.trackFitPct > 0 && (
                          <ArchivalStampBadge label={`${item.trackFitPct}% FIT`} tone="sage" />
                        )}
                      </div>
                    </div>
                    <h4 className="text-sm font-bold text-slate-900">{item.course.title_ar}</h4>
                    <p className="text-[11px] text-slate-500">
                      L{item.recommendedLevel} · {item.sessions.length} sessions
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs">
                    <button
                      type="button"
                      onClick={() => setFeedbackCourse(item.course.course_code)}
                      className="text-amber-700 hover:underline font-semibold cursor-pointer"
                    >
                      {t('ui.campus_components_Advisor.rate_exam_btn')}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleCourse(item.course.course_code)}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg font-bold cursor-pointer ${
                        selected
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-900 hover:bg-slate-800 text-white'
                      }`}
                    >
                      {selected && <Check className="w-3.5 h-3.5" />}
                      <span>
                        {selected
                          ? t('ui.campus_components_Advisor.in_plan')
                          : t('ui.campus_components_Advisor.add_to_plan')}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Blocked Courses */}
        {solution.blocked.length > 0 && (
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {t('ui.campus_components_Advisor.blocked_courses')} ({solution.blocked.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {solution.blocked.map((item) => (
                <div
                  key={item.course.course_code}
                  className="bg-slate-100/70 border border-slate-200 rounded-xl p-3 flex items-center justify-between gap-2 text-xs opacity-80"
                >
                  <div className="min-w-0">
                    <span className="font-mono font-bold text-slate-700">
                      {item.course.course_code}
                    </span>{' '}
                    <span className="font-semibold text-slate-800 truncate">
                      {item.course.title_ar}
                    </span>
                    {item.missingPrereqs.length > 0 && (
                      <p className="text-[11px] text-rose-600 font-mono">
                        Prereqs: {item.missingPrereqs.join(', ')}
                      </p>
                    )}
                  </div>
                  <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {showRulesModal && <ExamConductRulesModal onClose={() => setShowRulesModal(false)} />}
      {feedbackCourse && (
        <PostExamFeedbackModal
          initialCourseCode={feedbackCourse}
          onClose={() => setFeedbackCourse(null)}
          onSubmitted={() => {}}
        />
      )}
    </div>
  );
};

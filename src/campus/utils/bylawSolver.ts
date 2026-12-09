import coursesMasterRaw from '../../data/dataset/courses_master.json';
import programPlansRaw from '../../data/dataset/program_plans.json';
import termSchedulesRaw from '../../data/dataset/term_schedules_s2_2026.json';
import examRulesRaw from '../../data/dataset/exam_rules.json';
import { CareerTrackSlug } from '../../shared/trackPreferencesStore';

export type AdvisorProgramId = 'cs' | 'stat_cs' | 'math';
export type AdvisorGoal = 'gpa_boost' | 'track_focus' | 'balanced';
export type AdvisorTermType = 'regular' | 'summer';

export interface MasterCourse {
  course_code: string;
  title_ar: string;
  credit_hours: number | null;
  department: string;
  default_prerequisites: string[];
  track_weights: Record<string, number>;
  intelligence_stats?: {
    approved_reviews_count: number;
    difficulty_posterior: number | null;
    doctor_strictness_posterior: number | null;
    gpa_ease_posterior: number | null;
  };
}

export interface ScheduleSession {
  program_id: string;
  level: number;
  day: string;
  start_time: string;
  end_time: string;
  course_code: string;
  title_ar: string;
  session_type: string;
  location: string;
  instructor: string;
}

export interface ExamConductRule {
  rule_number: number;
  category: string;
  severity: 'critical' | 'warning' | 'info';
  short_title_ar: string;
  text_ar: string;
  applies_to: string[];
}

export interface RecommendedCourse {
  course: MasterCourse;
  recommendedLevel: number;
  requirementType: string;
  eligible: boolean;
  missingPrereqs: string[];
  trackFitPct: number;
  gpaEaseScore: number;
  score: number;
  sessions: ScheduleSession[];
}

export interface ClashConflict {
  courseA: string;
  courseB: string;
  day: string;
  timeRange: string;
}

const coursesMaster = (coursesMasterRaw as unknown as { courses: MasterCourse[] }).courses;
const programPlans = (
  programPlansRaw as {
    programs: {
      program_id: string;
      name_en: string;
      name_ar: string;
      entries: {
        course_code: string;
        recommended_level: number;
        requirement_type: string;
      }[];
    }[];
  }
).programs;

const termSessions = (termSchedulesRaw as { sessions: ScheduleSession[] }).sessions;
export const EXAM_CONDUCT_RULES: ExamConductRule[] = (
  examRulesRaw as { rules: ExamConductRule[] }
).rules;

export function getMaxTermCredits(completedCredits: number, term: AdvisorTermType): number {
  if (term === 'summer') return 9;
  if (completedCredits >= 122) return 24;
  if (completedCredits >= 101) return 21;
  return 18;
}

export function getAllMasterCourses(): MasterCourse[] {
  return coursesMaster.filter((c) => (c.credit_hours ?? 0) > 0);
}

export function solveBylawRecommendations(params: {
  programId: AdvisorProgramId;
  level: number;
  completedCredits: number;
  term: AdvisorTermType;
  goal: AdvisorGoal;
  primaryTrack: CareerTrackSlug;
  passedCodes: string[];
  failedCodes: string[];
}): {
  maxCredits: number;
  eligible: RecommendedCourse[];
  blocked: RecommendedCourse[];
} {
  const maxCredits = getMaxTermCredits(params.completedCredits, params.term);
  const plan = programPlans.find((p) => p.program_id === params.programId) || programPlans[0];
  const passedSet = new Set(params.passedCodes);
  const failedSet = new Set(params.failedCodes);
  const courseMap = new Map(coursesMaster.map((c) => [c.course_code, c]));

  const seen = new Set<string>();
  const eligible: RecommendedCourse[] = [];
  const blocked: RecommendedCourse[] = [];

  for (const entry of plan.entries) {
    if (seen.has(entry.course_code)) continue;
    seen.add(entry.course_code);

    const course = courseMap.get(entry.course_code);
    if (!course || (course.credit_hours ?? 0) <= 0) continue;
    if (passedSet.has(course.course_code)) continue;

    const missingPrereqs = course.default_prerequisites.filter((p) => !passedSet.has(p));
    const levelAllowed = entry.recommended_level <= params.level + 1 || failedSet.has(course.course_code);
    const isEligible = missingPrereqs.length === 0 && levelAllowed;

    const trackWeight = course.track_weights?.[params.primaryTrack] || 0;
    const trackFitPct = Math.min(100, Math.round(trackWeight * 100));
    const gpaEaseScore = course.intelligence_stats?.gpa_ease_posterior ?? 3.5;

    let score = 50;
    if (failedSet.has(course.course_code)) score += 40;
    if (entry.requirement_type.includes('mandatory')) score += 20;
    if (params.goal === 'track_focus') score += trackFitPct * 0.6;
    else if (params.goal === 'gpa_boost') score += gpaEaseScore * 12;
    else score += trackFitPct * 0.3 + gpaEaseScore * 6;

    const sessions = termSessions.filter(
      (s) => s.program_id === params.programId && s.course_code === course.course_code
    );

    const rec: RecommendedCourse = {
      course,
      recommendedLevel: entry.recommended_level,
      requirementType: entry.requirement_type,
      eligible: isEligible,
      missingPrereqs,
      trackFitPct,
      gpaEaseScore,
      score,
      sessions,
    };

    if (isEligible) eligible.push(rec);
    else blocked.push(rec);
  }

  eligible.sort((a, b) => b.score - a.score);
  return { maxCredits, eligible, blocked: blocked.slice(0, 12) };
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

export function detectScheduleClashes(
  chosenCodes: string[],
  programId: AdvisorProgramId
): ClashConflict[] {
  const conflicts: ClashConflict[] = [];
  const chosenSet = new Set(chosenCodes);
  const relevant = termSessions.filter(
    (s) => s.program_id === programId && chosenSet.has(s.course_code)
  );

  for (let i = 0; i < relevant.length; i++) {
    for (let j = i + 1; j < relevant.length; j++) {
      const a = relevant[i];
      const b = relevant[j];
      if (a.course_code === b.course_code || a.day !== b.day) continue;
      const startA = toMinutes(a.start_time);
      const endA = toMinutes(a.end_time);
      const startB = toMinutes(b.start_time);
      const endB = toMinutes(b.end_time);
      if (startA < endB && startB < endA) {
        conflicts.push({
          courseA: a.course_code,
          courseB: b.course_code,
          day: a.day,
          timeRange: `${a.start_time}-${a.end_time} vs ${b.start_time}-${b.end_time}`,
        });
      }
    }
  }
  return conflicts;
}

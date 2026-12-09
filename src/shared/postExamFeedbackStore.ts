export type ExamFeedbackPhase = 'quiz' | 'midterm' | 'practical' | 'oral' | 'final_exam';

export interface PostExamFeedbackItem {
  id: string;
  courseCode: string;
  phase: ExamFeedbackPhase;
  doctorName: string;
  difficulty: number; // 1-5
  doctorStrictness: number; // 1-5
  gpaEase: number; // 1-5
  advice: string;
  createdAt: string;
}

const STORAGE_KEY = 'studysync_post_exam_feedback_v1';
export const FEEDBACK_UPDATED_EVENT = 'studysync_feedback_updated';

const SEED_FEEDBACK: PostExamFeedbackItem[] = [
  {
    id: 'fb-seed-1',
    courseCode: 'CS301',
    phase: 'midterm',
    doctorName: 'Prof. Dr. Ahmed Mansour',
    difficulty: 4,
    doctorStrictness: 3,
    gpaEase: 4,
    advice: 'Focus heavily on recurrence relations and DP table reconstruction.',
    createdAt: '3 days ago',
  },
  {
    id: 'fb-seed-2',
    courseCode: 'AI304',
    phase: 'quiz',
    doctorName: 'Dr. Mona El-Sayed',
    difficulty: 3,
    doctorStrictness: 3,
    gpaEase: 4,
    advice: 'Review matrix dimension shapes in backprop derivations.',
    createdAt: '1 week ago',
  },
];

function readFeedback(): PostExamFeedbackItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED_FEEDBACK;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SEED_FEEDBACK;
  } catch {
    return SEED_FEEDBACK;
  }
}

export function getPostExamFeedback(courseCode?: string): PostExamFeedbackItem[] {
  const all = readFeedback();
  return courseCode ? all.filter((f) => f.courseCode === courseCode) : all;
}

export function submitPostExamFeedback(
  input: Omit<PostExamFeedbackItem, 'id' | 'createdAt'>
): { ok: true; item: PostExamFeedbackItem } | { ok: false; reason: 'duplicate' } {
  const all = readFeedback();
  const exists = all.some(
    (f) => f.courseCode === input.courseCode && f.phase === input.phase
  );
  if (exists) {
    return { ok: false, reason: 'duplicate' };
  }
  const item: PostExamFeedbackItem = {
    ...input,
    id: `fb-${Date.now()}`,
    createdAt: 'Just now',
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([item, ...all]));
    window.dispatchEvent(new CustomEvent(FEEDBACK_UPDATED_EVENT));
  } catch {
    // ignore
  }
  return { ok: true, item };
}


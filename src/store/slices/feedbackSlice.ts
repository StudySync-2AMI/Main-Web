import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type ExamFeedbackPhase = 'quiz' | 'midterm' | 'practical' | 'oral' | 'final_exam';

export interface PostExamFeedbackItem {
  id: string;
  courseCode: string;
  phase: ExamFeedbackPhase;
  doctorName: string;
  difficulty: number;
  doctorStrictness: number;
  gpaEase: number;
  advice: string;
  createdAt: string;
}

export const FEEDBACK_STORAGE_KEY = 'studysync_post_exam_feedback_v1';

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

function loadFeedback(): PostExamFeedbackItem[] {
  try {
    const raw = localStorage.getItem(FEEDBACK_STORAGE_KEY);
    if (!raw) return SEED_FEEDBACK;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SEED_FEEDBACK;
  } catch {
    return SEED_FEEDBACK;
  }
}

interface FeedbackState {
  items: PostExamFeedbackItem[];
}

const initialState: FeedbackState = {
  items: loadFeedback(),
};

const feedbackSlice = createSlice({
  name: 'feedback',
  initialState,
  reducers: {
    addPostExamFeedback(
      state,
      action: PayloadAction<Omit<PostExamFeedbackItem, 'id' | 'createdAt'>>
    ) {
      const exists = state.items.some(
        (f) =>
          f.courseCode === action.payload.courseCode &&
          f.phase === action.payload.phase
      );
      if (exists) return;
      state.items.unshift({
        ...action.payload,
        id: `fb-${Date.now()}`,
        createdAt: 'Just now',
      });
    },
    resetFeedback(state) {
      state.items = SEED_FEEDBACK;
    },
  },
});

export const { addPostExamFeedback, resetFeedback } = feedbackSlice.actions;
export default feedbackSlice.reducer;


export type BroadcastType = 'announcement' | 'exam' | 'cancelled' | 'material';
export type BroadcastChannel = 'doctor' | 'ta';

export interface CourseBroadcast {
  id: string;
  courseCode: string;
  channel: BroadcastChannel;
  type: BroadcastType;
  title: string;
  body: string;
  authorName: string;
  createdAt: string;
  attachmentTitle?: string;
}

const STORAGE_KEY = 'studysync_course_broadcasts_v1';
export const BROADCASTS_UPDATED_EVENT = 'studysync_broadcasts_updated';

const SEED_BROADCASTS: CourseBroadcast[] = [
  {
    id: 'bc-cs301-1',
    courseCode: 'CS301',
    channel: 'doctor',
    type: 'exam',
    title: 'Midterm Exam Scope & Formula Sheet',
    body: 'Midterm covers Asymptotic Analysis, Divide & Conquer, and Dynamic Programming (Lectures 1–5). One handwritten A4 cheat-sheet is permitted.',
    authorName: 'Prof. Dr. Ahmed Mansour',
    createdAt: '2 hours ago',
  },
  {
    id: 'bc-cs301-2',
    courseCode: 'CS301',
    channel: 'ta',
    type: 'material',
    title: 'Lab 4 DP Walkthrough & Solution Notes Posted',
    body: 'Uploaded the annotated DP memoization vs tabulation comparison sheet in Materials. Review before Sunday lab quiz.',
    authorName: 'Eng. Sarah Nabil',
    createdAt: 'Yesterday',
    attachmentTitle: 'Lab 4 — DP Walkthrough.pdf',
  },
  {
    id: 'bc-cs302-1',
    courseCode: 'CS302',
    channel: 'doctor',
    type: 'announcement',
    title: 'OS Process Scheduling Lab Moved to Hall C2',
    body: 'This week’s practical demonstration will be held in Hall C2 instead of Lab 3 due to server maintenance.',
    authorName: 'Prof. Dr. Ahmed Mansour',
    createdAt: '1 day ago',
  },
  {
    id: 'bc-ai304-1',
    courseCode: 'AI304',
    channel: 'doctor',
    type: 'material',
    title: 'Week 6 Backpropagation & CNN Slides Uploaded',
    body: 'Please download the updated lecture deck and review the gradient derivation appendix before Tuesday’s lecture.',
    authorName: 'Dr. Mona El-Sayed',
    createdAt: '3 hours ago',
    attachmentTitle: 'Lecture 06 — Backpropagation & CNNs.pdf',
  },
  {
    id: 'bc-is305-1',
    courseCode: 'IS305',
    channel: 'doctor',
    type: 'cancelled',
    title: 'Thursday Morning Lecture Rescheduled',
    body: 'Thursday 9:00 AM lecture is cancelled for the department seminar. Make-up slot will be announced next week.',
    authorName: 'Dr. Khaled Hassan',
    createdAt: '5 hours ago',
  },
];

function readStoredBroadcasts(): CourseBroadcast[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStoredBroadcasts(items: CourseBroadcast[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent(BROADCASTS_UPDATED_EVENT));
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export function getCourseBroadcasts(courseCode?: string): CourseBroadcast[] {
  const stored = readStoredBroadcasts();
  const seenIds = new Set(stored.map((b) => b.id));
  const combined = [
    ...stored,
    ...SEED_BROADCASTS.filter((b) => !seenIds.has(b.id)),
  ];
  return courseCode
    ? combined.filter((b) => b.courseCode === courseCode)
    : combined;
}

export function publishCourseBroadcast(params: {
  courseCode: string;
  channel: BroadcastChannel;
  type: BroadcastType;
  title: string;
  body: string;
  authorName: string;
  attachmentTitle?: string;
}): CourseBroadcast {
  const item: CourseBroadcast = {
    id: `bc-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    courseCode: params.courseCode,
    channel: params.channel,
    type: params.type,
    title: params.title.trim(),
    body: params.body.trim(),
    authorName: params.authorName,
    createdAt: 'Just now',
    attachmentTitle: params.attachmentTitle,
  };

  const current = readStoredBroadcasts();
  writeStoredBroadcasts([item, ...current]);
  return item;
}


import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { sampleMaterials } from '../../campus/data/mockData';
import { CourseMaterial, MaterialType } from '../../campus/types/material';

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

export function inferFileType(fileName: string): CourseMaterial['fileType'] {
  const ext = fileName.split('.').pop()?.toLowerCase();
  if (ext === 'pptx' || ext === 'ppt') return 'pptx';
  if (ext === 'zip' || ext === 'rar') return 'zip';
  if (ext === 'py') return 'py';
  if (ext === 'docx' || ext === 'doc') return 'docx';
  if (ext === 'mp4' || ext === 'mov') return 'mp4';
  return 'pdf';
}

export const MATERIALS_STORAGE_KEY = 'studysync_chat_synced_materials_v1';
export const BROADCASTS_STORAGE_KEY = 'studysync_course_broadcasts_v1';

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

function loadMaterials(): CourseMaterial[] {
  try {
    const raw = localStorage.getItem(MATERIALS_STORAGE_KEY);
    if (!raw) return sampleMaterials;
    const synced: CourseMaterial[] = JSON.parse(raw);
    if (!Array.isArray(synced)) return sampleMaterials;
    const seenIds = new Set(synced.map((m) => m.id));
    return [...synced, ...sampleMaterials.filter((m) => !seenIds.has(m.id))];
  } catch {
    return sampleMaterials;
  }
}

function loadBroadcasts(): CourseBroadcast[] {
  try {
    const raw = localStorage.getItem(BROADCASTS_STORAGE_KEY);
    if (!raw) return SEED_BROADCASTS;
    const stored: CourseBroadcast[] = JSON.parse(raw);
    if (!Array.isArray(stored)) return SEED_BROADCASTS;
    const seenIds = new Set(stored.map((b) => b.id));
    return [...stored, ...SEED_BROADCASTS.filter((b) => !seenIds.has(b.id))];
  } catch {
    return SEED_BROADCASTS;
  }
}

interface CoursesFeedState {
  materials: CourseMaterial[];
  broadcasts: CourseBroadcast[];
}

const initialState: CoursesFeedState = {
  materials: loadMaterials(),
  broadcasts: loadBroadcasts(),
};

const coursesFeedSlice = createSlice({
  name: 'coursesFeed',
  initialState,
  reducers: {
    publishMaterial(
      state,
      action: PayloadAction<{
        courseCode: string;
        courseName: string;
        title: string;
        type?: MaterialType;
        uploadedBy: string;
        uploaderRole: 'doctor' | 'ta' | 'student';
        fileName: string;
        fileSize?: string;
      }>
    ) {
      const p = action.payload;
      const material: CourseMaterial = {
        id: `mat-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        courseCode: p.courseCode,
        courseName: p.courseName,
        title: p.title.trim() || p.fileName,
        type: p.type || 'lecture',
        uploadedBy: p.uploadedBy,
        uploaderRole: p.uploaderRole,
        uploadDate: new Date().toISOString().slice(0, 10),
        fileSize: p.fileSize || '1.8 MB',
        fileType: inferFileType(p.fileName),
        downloadCount: 0,
        likes: 0,
        semester: 'Fall 2026',
      };
      state.materials.unshift(material);
    },
    publishBroadcast(
      state,
      action: PayloadAction<{
        courseCode: string;
        channel: BroadcastChannel;
        type: BroadcastType;
        title: string;
        body: string;
        authorName: string;
        attachmentTitle?: string;
      }>
    ) {
      const p = action.payload;
      state.broadcasts.unshift({
        id: `bc-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        courseCode: p.courseCode,
        channel: p.channel,
        type: p.type,
        title: p.title.trim(),
        body: p.body.trim(),
        authorName: p.authorName,
        createdAt: 'Just now',
        attachmentTitle: p.attachmentTitle,
      });
    },
    resetCoursesFeed(state) {
      state.materials = sampleMaterials;
      state.broadcasts = SEED_BROADCASTS;
    },
  },
});

export const { publishMaterial, publishBroadcast, resetCoursesFeed } =
  coursesFeedSlice.actions;
export default coursesFeedSlice.reducer;


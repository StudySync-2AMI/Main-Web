import { CourseMaterial, MaterialType } from '../campus/types/material';
import { sampleMaterials } from '../campus/data/mockData';

const STORAGE_KEY = 'studysync_chat_synced_materials_v1';
export const MATERIALS_UPDATED_EVENT = 'studysync_materials_updated';

function readSyncedMaterials(): CourseMaterial[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeSyncedMaterials(items: CourseMaterial[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent(MATERIALS_UPDATED_EVENT));
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export function getAllCourseMaterials(): CourseMaterial[] {
  const synced = readSyncedMaterials();
  const seenIds = new Set(synced.map((m) => m.id));
  const base = sampleMaterials.filter((m) => !seenIds.has(m.id));
  return [...synced, ...base];
}

export function inferFileType(
  fileName: string
): CourseMaterial['fileType'] {
  const ext = fileName.split('.').pop()?.toLowerCase();
  if (ext === 'pptx' || ext === 'ppt') return 'pptx';
  if (ext === 'zip' || ext === 'rar') return 'zip';
  if (ext === 'py') return 'py';
  if (ext === 'docx' || ext === 'doc') return 'docx';
  if (ext === 'mp4' || ext === 'mov') return 'mp4';
  return 'pdf';
}

export function publishMaterialFromChat(params: {
  courseCode: string;
  courseName: string;
  title: string;
  type?: MaterialType;
  uploadedBy: string;
  uploaderRole: 'doctor' | 'ta' | 'student';
  fileName: string;
  fileSize?: string;
}): CourseMaterial {
  const material: CourseMaterial = {
    id: `mat-chat-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    courseCode: params.courseCode,
    courseName: params.courseName,
    title: params.title.trim() || params.fileName,
    type: params.type || 'lecture',
    uploadedBy: params.uploadedBy,
    uploaderRole: params.uploaderRole,
    uploadDate: new Date().toISOString().slice(0, 10),
    fileSize: params.fileSize || '1.8 MB',
    fileType: inferFileType(params.fileName),
    downloadCount: 0,
    likes: 0,
    semester: 'Fall 2026',
  };

  const current = readSyncedMaterials();
  writeSyncedMaterials([material, ...current]);
  return material;
}


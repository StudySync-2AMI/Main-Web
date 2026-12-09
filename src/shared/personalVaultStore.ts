export type PersonalArtifactType = 'note' | 'image' | 'file' | 'voice';
export type PersonalNoteTag = 'summary' | 'reminder' | 'question';

export interface PersonalArtifact {
  id: string;
  courseCode: string;
  type: PersonalArtifactType;
  title: string;
  body?: string;
  tag?: PersonalNoteTag;
  fileName?: string;
  fileSizeLabel?: string;
  dataUrl?: string;
  durationSeconds?: number;
  createdAt: string;
}

const STORAGE_KEY = 'studysync_personal_vault_v1';
export const VAULT_UPDATED_EVENT = 'studysync_vault_updated';

const SEED_ARTIFACTS: PersonalArtifact[] = [
  {
    id: 'vault-seed-1',
    courseCode: 'CS301',
    type: 'note',
    tag: 'reminder',
    title: 'Master Theorem Edge Cases',
    body: 'Remember Case 2 logarithmic factor when f(n) = Theta(n^(log_b a) * log^k n). Review Lecture 2 slide 19 before midterm.',
    createdAt: '2 days ago',
  },
  {
    id: 'vault-seed-2',
    courseCode: 'CS301',
    type: 'voice',
    title: 'DP State Transition Recap',
    durationSeconds: 48,
    createdAt: 'Yesterday',
  },
  {
    id: 'vault-seed-3',
    courseCode: 'AI304',
    type: 'note',
    tag: 'summary',
    title: 'Vanishing Gradient Fixes',
    body: 'ReLU + He Initialization + Residual Skip Connections + BatchNorm/LayerNorm.',
    createdAt: 'Today',
  },
];

function readVault(): PersonalArtifact[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED_ARTIFACTS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SEED_ARTIFACTS;
  } catch {
    return SEED_ARTIFACTS;
  }
}

function writeVault(items: PersonalArtifact[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent(VAULT_UPDATED_EVENT));
  } catch {
    // ignore storage quota errors
  }
}

export function getPersonalArtifacts(courseCode: string): PersonalArtifact[] {
  return readVault().filter((a) => a.courseCode === courseCode);
}

export function addPersonalArtifact(
  item: Omit<PersonalArtifact, 'id' | 'createdAt'>
): PersonalArtifact {
  const created: PersonalArtifact = {
    ...item,
    id: `vault-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    createdAt: 'Just now',
  };
  writeVault([created, ...readVault()]);
  return created;
}

export function removePersonalArtifact(id: string): PersonalArtifact | null {
  const all = readVault();
  const target = all.find((a) => a.id === id) || null;
  writeVault(all.filter((a) => a.id !== id));
  return target;
}

export function restorePersonalArtifact(item: PersonalArtifact): void {
  const all = readVault();
  if (all.some((a) => a.id === item.id)) return;
  writeVault([item, ...all]);
}


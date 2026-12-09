import { createSlice, PayloadAction } from '@reduxjs/toolkit';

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

export const VAULT_STORAGE_KEY = 'studysync_personal_vault_v1';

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

function loadVault(): PersonalArtifact[] {
  try {
    const raw = localStorage.getItem(VAULT_STORAGE_KEY);
    if (!raw) return SEED_ARTIFACTS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SEED_ARTIFACTS;
  } catch {
    return SEED_ARTIFACTS;
  }
}

interface VaultState {
  items: PersonalArtifact[];
}

const initialState: VaultState = {
  items: loadVault(),
};

const vaultSlice = createSlice({
  name: 'vault',
  initialState,
  reducers: {
    addVaultArtifact(
      state,
      action: PayloadAction<Omit<PersonalArtifact, 'id' | 'createdAt'>>
    ) {
      state.items.unshift({
        ...action.payload,
        id: `vault-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        createdAt: 'Just now',
      });
    },
    removeVaultArtifact(state, action: PayloadAction<string>) {
      state.items = state.items.filter((a) => a.id !== action.payload);
    },
    restoreVaultArtifact(state, action: PayloadAction<PersonalArtifact>) {
      if (!state.items.some((a) => a.id === action.payload.id)) {
        state.items.unshift(action.payload);
      }
    },
    resetVault(state) {
      state.items = SEED_ARTIFACTS;
    },
  },
});

export const {
  addVaultArtifact,
  removeVaultArtifact,
  restoreVaultArtifact,
  resetVault,
} = vaultSlice.actions;
export default vaultSlice.reducer;


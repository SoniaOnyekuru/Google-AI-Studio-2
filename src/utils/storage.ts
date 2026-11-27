import { SavedProgress } from '../types/french';

const STORAGE_KEY = 'un_croissant_progress_v1';

export const DEFAULT_PROGRESS: SavedProgress = {
  practisedPhraseIds: [],
  completedDialogueIds: [],
  dialogueStepById: {},
  completedTranslationIds: [],
  correctTranslationIds: [],
  completedFillBlankIds: [],
  correctFillBlankIds: [],
  speechRate: 1,
  lastActivity: null,
};

export function loadProgress(): SavedProgress {
  if (typeof window === 'undefined') {
    return DEFAULT_PROGRESS;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_PROGRESS;
    }
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    return {
      practisedPhraseIds: Array.isArray(parsed.practisedPhraseIds)
        ? parsed.practisedPhraseIds
        : [],
      completedDialogueIds: Array.isArray(parsed.completedDialogueIds)
        ? parsed.completedDialogueIds
        : [],
      dialogueStepById:
        parsed.dialogueStepById && typeof parsed.dialogueStepById === 'object'
          ? parsed.dialogueStepById
          : {},
      completedTranslationIds: Array.isArray(parsed.completedTranslationIds)
        ? parsed.completedTranslationIds
        : [],
      correctTranslationIds: Array.isArray(parsed.correctTranslationIds)
        ? parsed.correctTranslationIds
        : [],
      completedFillBlankIds: Array.isArray(parsed.completedFillBlankIds)
        ? parsed.completedFillBlankIds
        : [],
      correctFillBlankIds: Array.isArray(parsed.correctFillBlankIds)
        ? parsed.correctFillBlankIds
        : [],
      speechRate: parsed.speechRate === 0.75 ? 0.75 : 1,
      lastActivity: parsed.lastActivity
        ? {
            ...parsed.lastActivity,
            practiceMode:
              (parsed.lastActivity.practiceMode as string | undefined) ===
              'translation'
                ? 'dialogue'
                : parsed.lastActivity.practiceMode,
          }
        : null,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: SavedProgress): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function clearProgress(): SavedProgress {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore errors
    }
  }
  return DEFAULT_PROGRESS;
}

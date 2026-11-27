import {
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  Unsubscribe,
  updateDoc,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { AppView, PracticeMode, SavedProgress, SituationId } from '../types/french';

// Constants synchronized verbatim with firebase-blueprint.json & firestore.rules
const ID_PATTERN = /^[a-zA-Z0-9_\-]+$/;
const MAX_UID_LENGTH = 128;
const MAX_LIST_ITEM_LENGTH = 64;
const MAX_PHRASE_IDS = 100;
const MAX_DIALOGUE_IDS = 50;
const MAX_DIALOGUE_STEPS = 20;
const MAX_EXERCISE_IDS = 100;
const MAX_LABEL_LENGTH = 160;
const VALID_VIEWS: AppView[] = ['situations', 'phrasebook', 'practice', 'guide'];
const VALID_SITUATIONS: SituationId[] = [
  'greetings',
  'dining',
  'shopping',
  'transport',
  'everyday',
];
const VALID_MODES: PracticeMode[] = ['dialogue', 'fill-blank'];

function sanitizeIdList(ids: string[], maxItems: number): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const id of ids) {
    if (
      typeof id === 'string' &&
      id.length >= 1 &&
      id.length <= MAX_LIST_ITEM_LENGTH &&
      !seen.has(id)
    ) {
      seen.add(id);
      out.push(id);
      if (out.length >= maxItems) break;
    }
  }
  return out;
}

function sanitizeDialogueSteps(
  steps: Record<string, number>,
): Record<string, number> {
  const out: Record<string, number> = {};
  const entries = Object.entries(steps).slice(0, MAX_DIALOGUE_STEPS);
  for (const [key, value] of entries) {
    if (
      typeof key === 'string' &&
      key.length >= 1 &&
      key.length <= MAX_LIST_ITEM_LENGTH &&
      typeof value === 'number' &&
      Number.isFinite(value) &&
      value >= 0
    ) {
      out[key] = Math.floor(value);
    }
  }
  return out;
}

function sanitizeLastActivity(
  lastActivity: SavedProgress['lastActivity'],
): SavedProgress['lastActivity'] {
  if (!lastActivity) return null;
  const view: AppView = VALID_VIEWS.includes(lastActivity.view)
    ? lastActivity.view
    : 'situations';
  const label =
    typeof lastActivity.label === 'string' && lastActivity.label.trim().length > 0
      ? lastActivity.label.trim().slice(0, MAX_LABEL_LENGTH)
      : 'Saved Progress';
  const updatedAt =
    typeof lastActivity.updatedAt === 'string' &&
    lastActivity.updatedAt.trim().length > 0
      ? lastActivity.updatedAt.slice(0, MAX_LIST_ITEM_LENGTH)
      : new Date().toISOString();

  const sanitized: NonNullable<SavedProgress['lastActivity']> = {
    view,
    label,
    updatedAt,
  };

  if (
    lastActivity.situationId &&
    VALID_SITUATIONS.includes(lastActivity.situationId)
  ) {
    sanitized.situationId = lastActivity.situationId;
  }

  const rawMode = lastActivity.practiceMode as string | undefined;
  if (rawMode === 'translation') {
    sanitized.practiceMode = 'dialogue';
  } else if (
    lastActivity.practiceMode &&
    VALID_MODES.includes(lastActivity.practiceMode)
  ) {
    sanitized.practiceMode = lastActivity.practiceMode;
  }

  if (
    typeof lastActivity.dialogueId === 'string' &&
    lastActivity.dialogueId.length >= 1 &&
    lastActivity.dialogueId.length <= MAX_LIST_ITEM_LENGTH &&
    ID_PATTERN.test(lastActivity.dialogueId)
  ) {
    sanitized.dialogueId = lastActivity.dialogueId;
  }

  return sanitized;
}

function buildProgressFields(progress: SavedProgress) {
  return {
    practisedPhraseIds: sanitizeIdList(progress.practisedPhraseIds, MAX_PHRASE_IDS),
    completedDialogueIds: sanitizeIdList(
      progress.completedDialogueIds,
      MAX_DIALOGUE_IDS,
    ),
    dialogueStepById: sanitizeDialogueSteps(progress.dialogueStepById),
    completedTranslationIds: sanitizeIdList(
      progress.completedTranslationIds,
      MAX_EXERCISE_IDS,
    ),
    correctTranslationIds: sanitizeIdList(
      progress.correctTranslationIds,
      MAX_EXERCISE_IDS,
    ),
    completedFillBlankIds: sanitizeIdList(
      progress.completedFillBlankIds,
      MAX_EXERCISE_IDS,
    ),
    correctFillBlankIds: sanitizeIdList(
      progress.correctFillBlankIds,
      MAX_EXERCISE_IDS,
    ),
    speechRate: progress.speechRate === 0.75 ? (0.75 as const) : (1 as const),
    lastActivity: sanitizeLastActivity(progress.lastActivity),
  };
}

function parseCloudSnapshot(data: Record<string, unknown>): SavedProgress {
  const rawLast = data.lastActivity as SavedProgress['lastActivity'] | undefined;
  return {
    practisedPhraseIds: Array.isArray(data.practisedPhraseIds)
      ? (data.practisedPhraseIds as string[])
      : [],
    completedDialogueIds: Array.isArray(data.completedDialogueIds)
      ? (data.completedDialogueIds as string[])
      : [],
    dialogueStepById:
      data.dialogueStepById && typeof data.dialogueStepById === 'object'
        ? (data.dialogueStepById as Record<string, number>)
        : {},
    completedTranslationIds: Array.isArray(data.completedTranslationIds)
      ? (data.completedTranslationIds as string[])
      : [],
    correctTranslationIds: Array.isArray(data.correctTranslationIds)
      ? (data.correctTranslationIds as string[])
      : [],
    completedFillBlankIds: Array.isArray(data.completedFillBlankIds)
      ? (data.completedFillBlankIds as string[])
      : [],
    correctFillBlankIds: Array.isArray(data.correctFillBlankIds)
      ? (data.correctFillBlankIds as string[])
      : [],
    speechRate: data.speechRate === 0.75 ? 0.75 : 1,
    lastActivity: sanitizeLastActivity(rawLast ?? null),
  };
}

export function mergeProgress(
  local: SavedProgress,
  cloud: SavedProgress,
): SavedProgress {
  const mergedSteps: Record<string, number> = { ...cloud.dialogueStepById };
  for (const [id, step] of Object.entries(local.dialogueStepById)) {
    mergedSteps[id] = Math.max(mergedSteps[id] ?? 0, step);
  }

  let latestActivity = cloud.lastActivity ?? local.lastActivity;
  if (cloud.lastActivity && local.lastActivity) {
    const cloudTime = Date.parse(cloud.lastActivity.updatedAt) || 0;
    const localTime = Date.parse(local.lastActivity.updatedAt) || 0;
    latestActivity = localTime >= cloudTime ? local.lastActivity : cloud.lastActivity;
  }

  return buildProgressFields({
    practisedPhraseIds: [
      ...cloud.practisedPhraseIds,
      ...local.practisedPhraseIds,
    ],
    completedDialogueIds: [
      ...cloud.completedDialogueIds,
      ...local.completedDialogueIds,
    ],
    dialogueStepById: mergedSteps,
    completedTranslationIds: [
      ...cloud.completedTranslationIds,
      ...local.completedTranslationIds,
    ],
    correctTranslationIds: [
      ...cloud.correctTranslationIds,
      ...local.correctTranslationIds,
    ],
    completedFillBlankIds: [
      ...cloud.completedFillBlankIds,
      ...local.completedFillBlankIds,
    ],
    correctFillBlankIds: [
      ...cloud.correctFillBlankIds,
      ...local.correctFillBlankIds,
    ],
    speechRate: local.lastActivity ? local.speechRate : cloud.speechRate,
    lastActivity: latestActivity,
  });
}

export function areProgressEqual(a: SavedProgress, b: SavedProgress): boolean {
  return JSON.stringify(buildProgressFields(a)) === JSON.stringify(buildProgressFields(b));
}

function assertValidUid(userId: string): void {
  if (
    !userId ||
    userId.length > MAX_UID_LENGTH ||
    !ID_PATTERN.test(userId)
  ) {
    throw new Error('Invalid user ID format.');
  }
}

export async function loadOrCreateCloudProgress(
  userId: string,
  localProgress: SavedProgress,
): Promise<{ progress: SavedProgress; existsInCloud: boolean }> {
  assertValidUid(userId);
  const path = `userProgress/${userId}`;
  const ref = doc(db, 'userProgress', userId);

  let snap;
  try {
    snap = await getDoc(ref);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }

  if (!snap.exists()) {
    const fields = buildProgressFields(localProgress);
    try {
      await setDoc(ref, {
        ownerId: userId,
        ...fields,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
    return { progress: fields, existsInCloud: true };
  }

  const cloudProgress = parseCloudSnapshot(snap.data());
  const merged = mergeProgress(localProgress, cloudProgress);

  if (!areProgressEqual(merged, cloudProgress)) {
    try {
      await updateDoc(ref, {
        ...buildProgressFields(merged),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  }

  return { progress: merged, existsInCloud: true };
}

export async function saveCloudProgress(
  userId: string,
  progress: SavedProgress,
): Promise<void> {
  assertValidUid(userId);
  const path = `userProgress/${userId}`;
  const ref = doc(db, 'userProgress', userId);
  const fields = buildProgressFields(progress);

  let snap;
  try {
    snap = await getDoc(ref);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }

  if (!snap.exists()) {
    try {
      await setDoc(ref, {
        ownerId: userId,
        ...fields,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
    return;
  }

  try {
    await updateDoc(ref, {
      ...fields,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export function subscribeToCloudProgress(
  userId: string,
  onUpdate: (cloudProgress: SavedProgress) => void,
  onError?: (error: Error) => void,
): Unsubscribe {
  assertValidUid(userId);
  const path = `userProgress/${userId}`;
  const ref = doc(db, 'userProgress', userId);

  return onSnapshot(
    ref,
    (snapshot) => {
      if (!snapshot.exists() || snapshot.metadata.hasPendingWrites) {
        return;
      }
      onUpdate(parseCloudSnapshot(snapshot.data()));
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, path);
      } catch (wrappedError) {
        if (onError && wrappedError instanceof Error) {
          onError(wrappedError);
        }
      }
    },
  );
}

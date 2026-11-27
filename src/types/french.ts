export type SituationId = 'greetings' | 'dining' | 'shopping' | 'transport' | 'everyday';

export type AppView = 'situations' | 'phrasebook' | 'practice' | 'guide';

export type PracticeMode = 'dialogue' | 'fill-blank';

export type TokenRole =
  | 'subject'
  | 'verb'
  | 'object'
  | 'question'
  | 'location'
  | 'method'
  | 'polite'
  | 'connector';

export interface StructureToken {
  text: string;
  role: TokenRole;
  label: string;
}

export interface SituationCategory {
  id: SituationId;
  title: string;
  subtitle: string;
  imagePath: string;
  imageAlt: string;
  tip: string;
}

export interface PhraseItem {
  id: string;
  situationId: SituationId;
  french: string;
  english: string;
  pronunciation: string;
  structureSummary?: string;
  structureTokens?: StructureToken[];
  note?: string;
  patternTag: string;
  keywords?: string[];
}

export interface GrammarRule {
  id: string;
  number: string;
  title: string;
  summary: string;
  keyTakeaway: string;
  examples: {
    french: string;
    english: string;
    pronunciation: string;
    explanation: string;
    tokens?: StructureToken[];
  }[];
}

export interface WordDistinction {
  id: string;
  pair: string;
  explanation: string;
  examples: {
    french: string;
    english: string;
  }[];
}

export interface DialogueChoice {
  id: string;
  french: string;
  english: string;
  pronunciation: string;
  isCorrect: boolean;
  feedback: string;
}

export interface DialogueTurn {
  id: string;
  speaker: 'local' | 'you';
  speakerLabel: string;
  french: string;
  english: string;
  pronunciation: string;
  note?: string;
  choices?: DialogueChoice[];
}

export interface DialogueScenario {
  id: string;
  situationId: SituationId;
  title: string;
  description: string;
  turns: DialogueTurn[];
}

export interface TranslationExercise {
  id: string;
  situationId: SituationId;
  direction: 'en-to-fr' | 'fr-to-en';
  prompt: string;
  contextHint: string;
  options: {
    id: string;
    text: string;
    pronunciation?: string;
    isCorrect: boolean;
  }[];
  explanation: string;
  audioText: string;
}

export interface FillBlankExercise {
  id: string;
  situationId: SituationId;
  focusArea: string;
  englishPrompt: string;
  beforeBlank: string;
  afterBlank: string;
  correctAnswer: string;
  fullFrench: string;
  pronunciation: string;
  options: string[];
  explanation: string;
}

export interface SavedProgress {
  practisedPhraseIds: string[];
  completedDialogueIds: string[];
  dialogueStepById: Record<string, number>;
  completedTranslationIds: string[];
  correctTranslationIds: string[];
  completedFillBlankIds: string[];
  correctFillBlankIds: string[];
  speechRate: 1 | 0.75;
  lastActivity: {
    view: AppView;
    situationId?: SituationId;
    practiceMode?: PracticeMode;
    dialogueId?: string;
    label: string;
    updatedAt: string;
  } | null;
}

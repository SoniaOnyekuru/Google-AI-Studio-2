import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  RotateCcw,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  DIALOGUE_SCENARIOS,
  FILL_BLANK_EXERCISES,
  TRANSLATION_EXERCISES,
} from '../data/curriculum';
import { PracticeMode, SavedProgress, SituationId } from '../types/french';
import { AudioButton } from './AudioButton';

interface PracticeViewProps {
  mode: PracticeMode;
  onChangeMode: (mode: PracticeMode) => void;
  activeDialogueId: string;
  onChangeDialogueId: (dialogueId: string) => void;
  filterSituation?: SituationId;
  progress: SavedProgress;
  onUpdateDialogueStep: (dialogueId: string, stepIndex: number, completed: boolean) => void;
  onRecordTranslation: (exerciseId: string, isCorrect: boolean) => void;
  onRecordFillBlank: (exerciseId: string, isCorrect: boolean) => void;
}

function normalizeFrenchAnswer(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']/g, "'")
    .replace(/[!?.,;:]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function PracticeView({
  mode,
  onChangeMode,
  activeDialogueId,
  onChangeDialogueId,
  filterSituation,
  progress,
  onUpdateDialogueStep,
  onRecordTranslation,
  onRecordFillBlank,
}: PracticeViewProps) {
  // Dialogue state
  const activeScenario = useMemo(
    () =>
      DIALOGUE_SCENARIOS.find((d) => d.id === activeDialogueId) ??
      DIALOGUE_SCENARIOS[0],
    [activeDialogueId],
  );

  const savedStep = progress.dialogueStepById[activeScenario.id] ?? 0;
  const isDialogueAlreadyDone = progress.completedDialogueIds.includes(
    activeScenario.id,
  );
  const [dialogueStep, setDialogueStep] = useState<number>(
    isDialogueAlreadyDone
      ? activeScenario.turns.length
      : Math.min(savedStep, activeScenario.turns.length),
  );
  const [dialogueInputMode, setDialogueInputMode] = useState<'select' | 'type'>(
    'select',
  );
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [typedDialogueAnswer, setTypedDialogueAnswer] = useState('');
  const [dialogueTurnSubmitted, setDialogueTurnSubmitted] = useState(false);
  const [showDialogueHints, setShowDialogueHints] = useState<boolean>(true);

  useEffect(() => {
    const nextSaved = progress.dialogueStepById[activeScenario.id] ?? 0;
    const done = progress.completedDialogueIds.includes(activeScenario.id);
    setDialogueStep(
      done
        ? activeScenario.turns.length
        : Math.min(nextSaved, activeScenario.turns.length),
    );
    setSelectedChoiceId(null);
    setTypedDialogueAnswer('');
    setDialogueTurnSubmitted(false);
  }, [
    activeScenario.id,
    activeScenario.turns.length,
    progress.completedDialogueIds,
    progress.dialogueStepById,
  ]);

  // Quick Phrase Translations state (joined under Conversations & Translations)
  const [translationScope, setTranslationScope] = useState<'all' | 'scenario'>(
    'all',
  );

  const translationList = useMemo(() => {
    const targetSituation =
      translationScope === 'scenario'
        ? activeScenario.situationId
        : filterSituation;
    if (!targetSituation) return TRANSLATION_EXERCISES;
    const matched = TRANSLATION_EXERCISES.filter(
      (ex) => ex.situationId === targetSituation,
    );
    return matched.length > 0 ? matched : TRANSLATION_EXERCISES;
  }, [translationScope, activeScenario.situationId, filterSituation]);

  const [translationIdx, setTranslationIdx] = useState(0);
  const [translationInputMode, setTranslationInputMode] = useState<'select' | 'type'>(
    'select',
  );
  const [selectedTranslationOption, setSelectedTranslationOption] = useState<
    string | null
  >(null);
  const [typedTranslation, setTypedTranslation] = useState('');
  const [translationSubmitted, setTranslationSubmitted] = useState(false);

  useEffect(() => {
    setTranslationIdx(0);
    setSelectedTranslationOption(null);
    setTypedTranslation('');
    setTranslationSubmitted(false);
  }, [filterSituation, translationScope, activeScenario.situationId]);

  // Fill-in-the-blank state
  const fillBlankList = useMemo(() => {
    if (!filterSituation) return FILL_BLANK_EXERCISES;
    const matched = FILL_BLANK_EXERCISES.filter(
      (ex) => ex.situationId === filterSituation,
    );
    return matched.length > 0 ? matched : FILL_BLANK_EXERCISES;
  }, [filterSituation]);

  const [fillIdx, setFillIdx] = useState(0);
  const [selectedFillWord, setSelectedFillWord] = useState<string | null>(null);
  const [fillSubmitted, setFillSubmitted] = useState(false);

  useEffect(() => {
    setFillIdx(0);
    setSelectedFillWord(null);
    setFillSubmitted(false);
  }, [filterSituation]);

  // Current dialogue turn helpers
  const currentTurn =
    dialogueStep < activeScenario.turns.length
      ? activeScenario.turns[dialogueStep]
      : null;

  const selectedChoice =
    currentTurn?.choices?.find((c) => c.id === selectedChoiceId) ?? null;
  const correctDialogueChoice =
    currentTurn?.choices?.find((c) => c.isCorrect) ?? null;

  const canSubmitDialogueTurn =
    Boolean(currentTurn && currentTurn.speaker === 'you') &&
    !dialogueTurnSubmitted &&
    (dialogueInputMode === 'select'
      ? selectedChoiceId !== null
      : typedDialogueAnswer.trim().length > 0);

  const isDialogueTurnCorrect = useMemo(() => {
    if (!dialogueTurnSubmitted || !currentTurn || currentTurn.speaker !== 'you') {
      return false;
    }
    if (dialogueInputMode === 'select') {
      return Boolean(selectedChoice?.isCorrect);
    }
    return (
      normalizeFrenchAnswer(typedDialogueAnswer) ===
      normalizeFrenchAnswer(currentTurn.french)
    );
  }, [
    dialogueTurnSubmitted,
    currentTurn,
    dialogueInputMode,
    selectedChoice,
    typedDialogueAnswer,
  ]);

  const dialogueTurnExplanation = useMemo(() => {
    if (!currentTurn) return '';
    if (dialogueInputMode === 'select' && selectedChoice) {
      return selectedChoice.feedback;
    }
    return (
      currentTurn.note ??
      correctDialogueChoice?.feedback ??
      'Compare your spelling with the expected French phrase above.'
    );
  }, [currentTurn, dialogueInputMode, selectedChoice, correctDialogueChoice]);

  const handleSubmitDialogueTurn = () => {
    if (!canSubmitDialogueTurn) return;
    setDialogueTurnSubmitted(true);
  };

  const handleRetryDialogueTurn = () => {
    setDialogueTurnSubmitted(false);
    setSelectedChoiceId(null);
    setTypedDialogueAnswer('');
  };

  const handleAdvanceDialogue = () => {
    const nextStep = dialogueStep + 1;
    const completed = nextStep >= activeScenario.turns.length;
    setDialogueStep(nextStep);
    setSelectedChoiceId(null);
    setTypedDialogueAnswer('');
    setDialogueTurnSubmitted(false);
    onUpdateDialogueStep(activeScenario.id, nextStep, completed);
  };

  const handleRestartDialogue = () => {
    setDialogueStep(0);
    setSelectedChoiceId(null);
    setTypedDialogueAnswer('');
    setDialogueTurnSubmitted(false);
    onUpdateDialogueStep(activeScenario.id, 0, false);
  };

  // Current quick translation helpers
  const currentTranslation = translationList[translationIdx] ?? translationList[0];
  const expectedTranslationOption =
    currentTranslation.options.find((o) => o.isCorrect) ??
    currentTranslation.options[0];
  const selectedOptionObj =
    currentTranslation.options.find((o) => o.id === selectedTranslationOption) ?? null;

  const isTranslationCorrect = useMemo(() => {
    if (!translationSubmitted) return false;
    if (translationInputMode === 'select') {
      return Boolean(selectedOptionObj?.isCorrect);
    }
    return (
      normalizeFrenchAnswer(typedTranslation) ===
      normalizeFrenchAnswer(expectedTranslationOption.text)
    );
  }, [
    translationSubmitted,
    translationInputMode,
    selectedOptionObj,
    typedTranslation,
    expectedTranslationOption.text,
  ]);

  const canSubmitTranslation =
    !translationSubmitted &&
    (translationInputMode === 'select'
      ? selectedTranslationOption !== null
      : typedTranslation.trim().length > 0);

  const handleSubmitTranslation = () => {
    if (!canSubmitTranslation) return;
    const correct =
      translationInputMode === 'select'
        ? Boolean(selectedOptionObj?.isCorrect)
        : normalizeFrenchAnswer(typedTranslation) ===
          normalizeFrenchAnswer(expectedTranslationOption.text);
    setTranslationSubmitted(true);
    onRecordTranslation(currentTranslation.id, correct);
  };

  const resetTranslationQuestion = (nextIdx: number) => {
    setTranslationIdx(nextIdx);
    setSelectedTranslationOption(null);
    setTypedTranslation('');
    setTranslationSubmitted(false);
  };

  // Current fill-in-the-blank helpers
  const currentFill = fillBlankList[fillIdx] ?? fillBlankList[0];
  const isFillCorrect =
    fillSubmitted &&
    selectedFillWord !== null &&
    selectedFillWord === currentFill.correctAnswer;

  const handleSubmitFill = () => {
    if (selectedFillWord === null || fillSubmitted) return;
    setFillSubmitted(true);
    onRecordFillBlank(
      currentFill.id,
      selectedFillWord === currentFill.correctAnswer,
    );
  };

  const resetFillQuestion = (nextIdx: number) => {
    setFillIdx(nextIdx);
    setSelectedFillWord(null);
    setFillSubmitted(false);
  };

  const matchingScenarioTranslationsCount = useMemo(
    () =>
      TRANSLATION_EXERCISES.filter(
        (ex) => ex.situationId === activeScenario.situationId,
      ).length,
    [activeScenario.situationId],
  );

  return (
    <div className="space-y-9">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#24211E]">
            Practice
          </h1>
          <p className="text-base text-[#57524C] max-w-2xl">
            Practise real conversations by translating English phrases into French, or complete sentences with fill-in-the-blank exercises.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Practice mode"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFE7DA] rounded-xl border border-[#DDD2C2] self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'dialogue'}
            onClick={() => onChangeMode('dialogue')}
            className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'dialogue'
                ? 'bg-[#FDFBF7] text-[#24211E] shadow-xs'
                : 'text-[#57524C] hover:text-[#24211E]'
            }`}
          >
            Conversations &amp; Translations
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'fill-blank'}
            onClick={() => onChangeMode('fill-blank')}
            className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'fill-blank'
                ? 'bg-[#FDFBF7] text-[#24211E] shadow-xs'
                : 'text-[#57524C] hover:text-[#24211E]'
            }`}
          >
            Fill in the Blank
          </button>
        </div>
      </div>

      {mode === 'dialogue' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {DIALOGUE_SCENARIOS.map((scenario) => {
              const isSelected = scenario.id === activeScenario.id;
              const isDone = progress.completedDialogueIds.includes(scenario.id);
              const saved = progress.dialogueStepById[scenario.id] ?? 0;

              return (
                <button
                  key={scenario.id}
                  type="button"
                  onClick={() => onChangeDialogueId(scenario.id)}
                  className={`text-left p-5 rounded-xl border transition-colors cursor-pointer min-h-[82px] flex flex-col justify-between gap-2 ${
                    isSelected
                      ? 'bg-[#FDFBF7] border-[#6E1D2E] ring-2 ring-[#6E1D2E]/15'
                      : 'bg-[#FDFBF7] border-[#DDD2C2] hover:border-[#C9B9A3]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[#78716A] tabular-nums">
                    <span>{scenario.turns.length} steps</span>
                    {isDone ? (
                      <span className="inline-flex items-center gap-1 text-[#23533A] font-medium">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        Completed
                      </span>
                    ) : saved > 0 ? (
                      <span className="text-[#6E1D2E] font-medium">
                        Step {saved + 1} of {scenario.turns.length}
                      </span>
                    ) : (
                      <span>Not started</span>
                    )}
                  </div>
                  <div className="font-display text-lg font-semibold text-[#24211E]">
                    {scenario.title}
                  </div>
                </button>
              );
            })}
          </div>

          <section className="bg-[#FDFBF7] border border-[#DDD2C2] rounded-2xl p-6 sm:p-9 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E6DDD0]">
              <div className="space-y-1">
                <div className="text-xs text-[#78716A] tabular-nums">
                  {dialogueStep >= activeScenario.turns.length
                    ? `Completed · ${activeScenario.turns.length} of ${activeScenario.turns.length} steps`
                    : `Step ${dialogueStep + 1} of ${activeScenario.turns.length}`}
                </div>
                <h2 className="font-display text-2xl font-semibold text-[#24211E]">
                  {activeScenario.title}
                </h2>
                <p className="text-sm text-[#57524C]">{activeScenario.description}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowDialogueHints((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 text-xs sm:text-sm font-medium text-[#57524C] bg-[#EFE7DA] hover:bg-[#E5DAC8] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {showDialogueHints ? (
                    <>
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                      <span>Hide English</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-4 h-4" aria-hidden="true" />
                      <span>Show English</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleRestartDialogue}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 text-xs sm:text-sm font-medium text-[#57524C] bg-[#FAF6F0] border border-[#DDD2C2] hover:bg-[#EFE7DA] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Restart</span>
                </button>
              </div>
            </div>

            {dialogueStep > 0 && (
              <div className="space-y-3">
                <p className="text-xs font-medium text-[#78716A]">
                  Conversation so far
                </p>
                <div className="space-y-3">
                  {activeScenario.turns.slice(0, dialogueStep).map((turn) => (
                    <div
                      key={turn.id}
                      className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        turn.speaker === 'you'
                          ? 'bg-[#F6EAEB]/60 border-[#DFC2C7]'
                          : 'bg-[#EFE7DA]/70 border-[#DDD2C2]'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="text-xs font-medium text-[#78716A]">
                          {turn.speakerLabel}
                        </div>
                        <div className="font-display text-lg font-semibold text-[#24211E]">
                          {turn.french}
                        </div>
                        {showDialogueHints && (
                          <div className="text-sm text-[#57524C]">{turn.english}</div>
                        )}
                      </div>
                      <AudioButton text={turn.french} rate={1} label="Listen" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentTurn ? (
              <div className="pt-2 space-y-5">
                {currentTurn.speaker === 'local' ? (
                  <div className="bg-[#EFE7DA]/70 border border-[#DDD2C2] rounded-xl p-6 space-y-4">
                    <div className="text-xs font-medium text-[#57524C]">
                      {currentTurn.speakerLabel} says:
                    </div>
                    <div className="space-y-1.5">
                      <p className="font-display text-2xl font-semibold text-[#24211E]">
                        {currentTurn.french}
                      </p>
                      {showDialogueHints && (
                        <>
                          <p className="text-base text-[#57524C]">
                            {currentTurn.english}
                          </p>
                          <p className="text-sm font-mono text-[#6E1D2E]">
                            {currentTurn.pronunciation}
                          </p>
                        </>
                      )}
                    </div>
                    {currentTurn.note && (
                      <p className="text-sm text-[#57524C]">{currentTurn.note}</p>
                    )}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <div className="flex items-center gap-2">
                        <AudioButton
                          text={currentTurn.french}
                          rate={1}
                          label="Listen"
                          variant="secondary"
                        />
                        <AudioButton
                          text={currentTurn.french}
                          rate={0.75}
                          label="0.75×"
                          variant="secondary"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={handleAdvanceDialogue}
                        className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 text-sm font-medium text-[#FAF6F0] bg-[#6E1D2E] hover:bg-[#581624] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Continue</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-[#6E1D2E]">
                          Your turn ({currentTurn.speakerLabel}) — Translate into French
                        </p>
                        <h3 className="font-display text-2xl font-semibold text-[#24211E]">
                          &ldquo;{currentTurn.english}&rdquo;
                        </h3>
                      </div>

                      <div
                        role="group"
                        aria-label="Conversation answer input method"
                        className="inline-flex items-center gap-1 p-1 bg-[#EFE7DA] rounded-lg border border-[#DDD2C2]"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setDialogueInputMode('select');
                            setDialogueTurnSubmitted(false);
                          }}
                          className={`min-h-[34px] px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            dialogueInputMode === 'select'
                              ? 'bg-[#FDFBF7] text-[#24211E] shadow-xs'
                              : 'text-[#57524C] hover:text-[#24211E]'
                          }`}
                        >
                          Select option
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setDialogueInputMode('type');
                            setDialogueTurnSubmitted(false);
                          }}
                          className={`min-h-[34px] px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            dialogueInputMode === 'type'
                              ? 'bg-[#FDFBF7] text-[#24211E] shadow-xs'
                              : 'text-[#57524C] hover:text-[#24211E]'
                          }`}
                        >
                          Type answer
                        </button>
                      </div>
                    </div>

                    {dialogueInputMode === 'select' ? (
                      <div
                        className="space-y-3"
                        role="radiogroup"
                        aria-label="French reply choices"
                      >
                        {currentTurn.choices?.map((choice) => {
                          const isPicked = selectedChoiceId === choice.id;
                          let style =
                            'bg-[#FAF6F0] border-[#DDD2C2] hover:border-[#C9B9A3] text-[#24211E]';

                          if (dialogueTurnSubmitted) {
                            if (choice.isCorrect) {
                              style = 'bg-[#EDF4EF] border-[#6BA07D] text-[#24211E]';
                            } else if (isPicked && !choice.isCorrect) {
                              style = 'bg-[#FBF3E6] border-[#C99B4E] text-[#24211E]';
                            } else {
                              style = 'bg-[#FAF6F0] border-[#E6DDD0] text-[#78716A]';
                            }
                          } else if (isPicked) {
                            style =
                              'bg-[#F6EAEB]/70 border-[#6E1D2E] ring-2 ring-[#6E1D2E]/15 text-[#24211E]';
                          }

                          return (
                            <button
                              key={choice.id}
                              type="button"
                              role="radio"
                              aria-checked={isPicked}
                              disabled={dialogueTurnSubmitted}
                              onClick={() => setSelectedChoiceId(choice.id)}
                              className={`w-full text-left p-4 rounded-xl border transition-colors min-h-[58px] flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                                dialogueTurnSubmitted ? 'cursor-default' : 'cursor-pointer'
                              } ${style}`}
                            >
                              <div className="space-y-0.5">
                                <div className="font-display text-lg font-semibold">
                                  {choice.french}
                                </div>
                                <div className="text-xs font-mono text-[#57524C]">
                                  {choice.pronunciation}
                                </div>
                              </div>

                              {dialogueTurnSubmitted && choice.isCorrect && (
                                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#23533A] whitespace-nowrap shrink-0">
                                  <Check className="w-4 h-4" aria-hidden="true" />
                                  Expected answer
                                </span>
                              )}
                              {dialogueTurnSubmitted && isPicked && !choice.isCorrect && (
                                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7C4A12] whitespace-nowrap shrink-0">
                                  <AlertCircle className="w-4 h-4" aria-hidden="true" />
                                  Your choice
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <label
                          htmlFor="dialogue-typed-input"
                          className="block text-sm font-medium text-[#24211E]"
                        >
                          Enter your French response
                        </label>
                        <input
                          id="dialogue-typed-input"
                          type="text"
                          value={typedDialogueAnswer}
                          disabled={dialogueTurnSubmitted}
                          onChange={(e) => setTypedDialogueAnswer(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && canSubmitDialogueTurn) {
                              handleSubmitDialogueTurn();
                            }
                          }}
                          placeholder="Type the French phrase here (accents optional)..."
                          className="w-full min-h-[48px] px-4 py-3 bg-[#FAF6F0] border border-[#DDD2C2] rounded-xl text-base text-[#24211E] placeholder:text-[#78716A] focus:outline-none focus:bg-[#FDFBF7] focus:border-[#6E1D2E] focus:ring-2 focus:ring-[#6E1D2E]/15 disabled:opacity-75"
                        />
                        <p className="text-xs text-[#78716A]">
                          Tip: Capital letters, accents, and punctuation are flexible when checking your answer.
                        </p>
                      </div>
                    )}

                    {!dialogueTurnSubmitted ? (
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <span className="text-xs text-[#78716A]">
                          {dialogueInputMode === 'select'
                            ? 'Select an option above, then submit your response.'
                            : 'Type your French response, then submit.'}
                        </span>
                        <button
                          type="button"
                          disabled={!canSubmitDialogueTurn}
                          onClick={handleSubmitDialogueTurn}
                          className="min-h-[44px] px-5 py-2 text-sm font-medium text-[#FAF6F0] bg-[#6E1D2E] hover:bg-[#581624] disabled:opacity-40 disabled:pointer-events-none rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Submit Answer
                        </button>
                      </div>
                    ) : (
                      <div
                        className={`p-5 rounded-xl border space-y-3.5 ${
                          isDialogueTurnCorrect
                            ? 'bg-[#EDF4EF] border-[#BFD4C5]'
                            : 'bg-[#FBF3E6] border-[#E6CEA6]'
                        }`}
                      >
                        <div
                          className={`inline-flex items-center gap-2 text-sm font-semibold ${
                            isDialogueTurnCorrect ? 'text-[#23533A]' : 'text-[#7C4A12]'
                          }`}
                        >
                          {isDialogueTurnCorrect ? (
                            <>
                              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                              <span>Correct! Well done.</span>
                            </>
                          ) : (
                            <>
                              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                              <span>Not quite right.</span>
                            </>
                          )}
                        </div>

                        {!isDialogueTurnCorrect && (
                          <div className="bg-[#FDFBF7] border border-[#E6CEA6] rounded-lg p-3.5 space-y-1">
                            <p className="text-xs font-medium text-[#78716A]">
                              Expected French answer:
                            </p>
                            <p className="font-display text-lg font-semibold text-[#24211E]">
                              {currentTurn.french}
                            </p>
                            <p className="text-xs font-mono text-[#6E1D2E]">
                              Pronunciation: {currentTurn.pronunciation}
                            </p>
                          </div>
                        )}

                        <p className="text-sm text-[#24211E] leading-relaxed">
                          {dialogueTurnExplanation}
                        </p>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                          <div className="flex items-center gap-2">
                            <AudioButton
                              text={currentTurn.french}
                              rate={1}
                              label="Hear French"
                            />
                            <AudioButton
                              text={currentTurn.french}
                              rate={0.75}
                              label="0.75×"
                            />
                          </div>

                          {isDialogueTurnCorrect ? (
                            <button
                              type="button"
                              onClick={handleAdvanceDialogue}
                              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 text-sm font-medium text-[#FAF6F0] bg-[#6E1D2E] hover:bg-[#581624] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              <span>
                                {dialogueStep + 1 >= activeScenario.turns.length
                                  ? 'Finish dialogue'
                                  : 'Next step'}
                              </span>
                              <ArrowRight className="w-4 h-4" aria-hidden="true" />
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={handleRetryDialogueTurn}
                              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 text-sm font-medium text-[#24211E] bg-[#FDFBF7] border border-[#DDD2C2] hover:bg-[#EFE7DA] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              <RotateCcw className="w-4 h-4" aria-hidden="true" />
                              <span>Try again</span>
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-[#EDF4EF] border border-[#BFD4C5] rounded-xl p-6 space-y-4">
                <div className="flex items-center gap-2 text-[#23533A] font-semibold">
                  <Check className="w-5 h-5" aria-hidden="true" />
                  <span>Dialogue completed</span>
                </div>
                <p className="text-sm sm:text-base text-[#24211E]">
                  You completed <strong>{activeScenario.title}</strong>. Try another conversation above, practise individual phrases below, or switch to Fill in the Blank.
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleRestartDialogue}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 text-sm font-medium text-[#24211E] bg-[#FDFBF7] border border-[#DDD2C2] hover:bg-[#EFE7DA] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Practise again</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeMode('fill-blank')}
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 text-sm font-medium text-[#FAF6F0] bg-[#6E1D2E] hover:bg-[#581624] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Try Fill in the Blank</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* Joined Quick Phrase Translations */}
          <section
            aria-label="Phrase translations"
            className="bg-[#FDFBF7] border border-[#DDD2C2] rounded-2xl p-6 sm:p-9 space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E6DDD0]">
              <div className="space-y-1">
                <div className="text-xs text-[#78716A] tabular-nums">
                  Phrase Translations · Exercise {translationIdx + 1} of{' '}
                  {translationList.length} · {progress.correctTranslationIds.length} of{' '}
                  {TRANSLATION_EXERCISES.length} mastered
                </div>
                <h2 className="font-display text-2xl font-semibold text-[#24211E]">
                  Quick Phrase Translations
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {matchingScenarioTranslationsCount > 0 && (
                  <div
                    role="group"
                    aria-label="Phrase topic filter"
                    className="inline-flex items-center gap-1 p-1 bg-[#EFE7DA] rounded-lg border border-[#DDD2C2]"
                  >
                    <button
                      type="button"
                      onClick={() => setTranslationScope('all')}
                      className={`min-h-[34px] px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        translationScope === 'all'
                          ? 'bg-[#FDFBF7] text-[#24211E] shadow-xs'
                          : 'text-[#57524C] hover:text-[#24211E]'
                      }`}
                    >
                      All phrases ({TRANSLATION_EXERCISES.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setTranslationScope('scenario')}
                      className={`min-h-[34px] px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        translationScope === 'scenario'
                          ? 'bg-[#FDFBF7] text-[#24211E] shadow-xs'
                          : 'text-[#57524C] hover:text-[#24211E]'
                      }`}
                    >
                      This topic ({matchingScenarioTranslationsCount})
                    </button>
                  </div>
                )}

                <div
                  role="group"
                  aria-label="Answer input method"
                  className="inline-flex items-center gap-1 p-1 bg-[#EFE7DA] rounded-lg border border-[#DDD2C2]"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setTranslationInputMode('select');
                      setTranslationSubmitted(false);
                    }}
                    className={`min-h-[34px] px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      translationInputMode === 'select'
                        ? 'bg-[#FDFBF7] text-[#24211E] shadow-xs'
                        : 'text-[#57524C] hover:text-[#24211E]'
                    }`}
                  >
                    Select option
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTranslationInputMode('type');
                      setTranslationSubmitted(false);
                    }}
                    className={`min-h-[34px] px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      translationInputMode === 'type'
                        ? 'bg-[#FDFBF7] text-[#24211E] shadow-xs'
                        : 'text-[#57524C] hover:text-[#24211E]'
                    }`}
                  >
                    Type answer
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium text-[#6E1D2E]">
                English phrase
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#24211E]">
                {currentTranslation.prompt}
              </h3>
              <p className="text-sm text-[#57524C]">{currentTranslation.contextHint}</p>
            </div>

            {translationInputMode === 'select' ? (
              <div
                className="space-y-3"
                role="radiogroup"
                aria-label="French answer choices"
              >
                {currentTranslation.options.map((opt) => {
                  const isSelected = selectedTranslationOption === opt.id;
                  let btnStyle =
                    'bg-[#FAF6F0] border-[#DDD2C2] hover:border-[#C9B9A3] text-[#24211E]';

                  if (translationSubmitted) {
                    if (opt.isCorrect) {
                      btnStyle = 'bg-[#EDF4EF] border-[#6BA07D] text-[#24211E]';
                    } else if (isSelected && !opt.isCorrect) {
                      btnStyle = 'bg-[#FBF3E6] border-[#C99B4E] text-[#24211E]';
                    } else {
                      btnStyle = 'bg-[#FAF6F0] border-[#E6DDD0] text-[#78716A]';
                    }
                  } else if (isSelected) {
                    btnStyle =
                      'bg-[#F6EAEB]/70 border-[#6E1D2E] ring-2 ring-[#6E1D2E]/15 text-[#24211E]';
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={translationSubmitted}
                      onClick={() => setSelectedTranslationOption(opt.id)}
                      className={`w-full text-left p-4 rounded-xl border transition-colors min-h-[56px] flex items-center justify-between gap-3 ${
                        translationSubmitted ? 'cursor-default' : 'cursor-pointer'
                      } ${btnStyle}`}
                    >
                      <div>
                        <div className="text-base sm:text-lg font-medium">{opt.text}</div>
                        {opt.pronunciation && (
                          <div className="text-xs font-mono text-[#78716A] mt-0.5">
                            {opt.pronunciation}
                          </div>
                        )}
                      </div>

                      {translationSubmitted && opt.isCorrect && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#23533A] whitespace-nowrap shrink-0">
                          <Check className="w-4 h-4" aria-hidden="true" />
                          Expected answer
                        </span>
                      )}
                      {translationSubmitted && isSelected && !opt.isCorrect && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7C4A12] whitespace-nowrap shrink-0">
                          <AlertCircle className="w-4 h-4" aria-hidden="true" />
                          Your choice
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-2">
                <label
                  htmlFor="translation-typed-input"
                  className="block text-sm font-medium text-[#24211E]"
                >
                  Enter your French answer
                </label>
                <input
                  id="translation-typed-input"
                  type="text"
                  value={typedTranslation}
                  disabled={translationSubmitted}
                  onChange={(e) => setTypedTranslation(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && canSubmitTranslation) {
                      handleSubmitTranslation();
                    }
                  }}
                  placeholder="Type the French phrase here (accents optional)..."
                  className="w-full min-h-[48px] px-4 py-3 bg-[#FAF6F0] border border-[#DDD2C2] rounded-xl text-base text-[#24211E] placeholder:text-[#78716A] focus:outline-none focus:bg-[#FDFBF7] focus:border-[#6E1D2E] focus:ring-2 focus:ring-[#6E1D2E]/15 disabled:opacity-75"
                />
                <p className="text-xs text-[#78716A]">
                  Tip: Capital letters, accents, and punctuation are flexible when checking your answer.
                </p>
              </div>
            )}

            {!translationSubmitted ? (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-xs text-[#78716A]">
                  {translationInputMode === 'select'
                    ? 'Select an option above, then submit your response.'
                    : 'Type your French response, then submit.'}
                </span>
                <button
                  type="button"
                  disabled={!canSubmitTranslation}
                  onClick={handleSubmitTranslation}
                  className="min-h-[44px] px-5 py-2 text-sm font-medium text-[#FAF6F0] bg-[#6E1D2E] hover:bg-[#581624] disabled:opacity-40 disabled:pointer-events-none rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Submit Answer
                </button>
              </div>
            ) : (
              <div
                className={`p-5 rounded-xl border space-y-3.5 ${
                  isTranslationCorrect
                    ? 'bg-[#EDF4EF] border-[#BFD4C5]'
                    : 'bg-[#FBF3E6] border-[#E6CEA6]'
                }`}
              >
                <div
                  className={`inline-flex items-center gap-2 text-sm font-semibold ${
                    isTranslationCorrect ? 'text-[#23533A]' : 'text-[#7C4A12]'
                  }`}
                >
                  {isTranslationCorrect ? (
                    <>
                      <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Correct! Well done.</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Not quite right.</span>
                    </>
                  )}
                </div>

                {!isTranslationCorrect && (
                  <div className="bg-[#FDFBF7] border border-[#E6CEA6] rounded-lg p-3.5 space-y-1">
                    <p className="text-xs font-medium text-[#78716A]">
                      Expected French answer:
                    </p>
                    <p className="font-display text-lg font-semibold text-[#24211E]">
                      {expectedTranslationOption.text}
                    </p>
                    {expectedTranslationOption.pronunciation && (
                      <p className="text-xs font-mono text-[#6E1D2E]">
                        Pronunciation: {expectedTranslationOption.pronunciation}
                      </p>
                    )}
                  </div>
                )}

                <p className="text-sm text-[#24211E] leading-relaxed">
                  {currentTranslation.explanation}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <AudioButton
                      text={currentTranslation.audioText}
                      rate={1}
                      label="Hear French"
                    />
                    <AudioButton
                      text={currentTranslation.audioText}
                      rate={0.75}
                      label="0.75×"
                    />
                  </div>

                  {!isTranslationCorrect && (
                    <button
                      type="button"
                      onClick={() => {
                        setTranslationSubmitted(false);
                        setSelectedTranslationOption(null);
                        setTypedTranslation('');
                      }}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 text-sm font-medium text-[#24211E] bg-[#FDFBF7] border border-[#DDD2C2] hover:bg-[#EFE7DA] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      <span>Try again</span>
                    </button>
                  )}
                </div>
              </div>
            )}

            <div className="pt-3 border-t border-[#E6DDD0] flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={translationIdx === 0}
                onClick={() => resetTranslationQuestion(Math.max(0, translationIdx - 1))}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 text-sm font-medium text-[#57524C] bg-[#EFE7DA] hover:bg-[#E5DAC8] disabled:opacity-40 disabled:pointer-events-none rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  resetTranslationQuestion(
                    translationIdx + 1 >= translationList.length ? 0 : translationIdx + 1,
                  )
                }
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 text-sm font-medium text-[#FAF6F0] bg-[#6E1D2E] hover:bg-[#581624] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>
                  {translationIdx + 1 >= translationList.length
                    ? 'Start over'
                    : 'Next exercise'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </section>
        </div>
      )}

      {mode === 'fill-blank' && (
        <section className="bg-[#FDFBF7] border border-[#DDD2C2] rounded-2xl p-6 sm:p-9 max-w-3xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E6DDD0] text-xs text-[#78716A] tabular-nums">
            <span>
              Exercise {fillIdx + 1} of {fillBlankList.length} ·{' '}
              <span className="text-[#24211E] font-medium">
                {currentFill.focusArea}
              </span>
            </span>
            <span>
              {progress.correctFillBlankIds.length} of {FILL_BLANK_EXERCISES.length}{' '}
              mastered
            </span>
          </div>

          <div className="space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#6E1D2E]">
                English phrase
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#24211E]">
                {currentFill.englishPrompt}
              </h2>
            </div>

            <div className="bg-[#EFE7DA]/60 border border-[#DDD2C2] rounded-xl p-6">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#24211E] leading-relaxed">
                <span>{currentFill.beforeBlank}</span>
                <span
                  className={`inline-block min-w-[92px] text-center px-3 py-0.5 mx-1 rounded-lg border-b-2 transition-colors ${
                    !fillSubmitted
                      ? selectedFillWord === null
                        ? 'bg-[#FDFBF7] border-[#6E1D2E] text-[#78716A]'
                        : 'bg-[#F6EAEB] border-[#6E1D2E] text-[#6E1D2E]'
                      : isFillCorrect
                        ? 'bg-[#EDF4EF] border-[#23533A] text-[#23533A]'
                        : 'bg-[#FBF3E6] border-[#7C4A12] text-[#7C4A12]'
                  }`}
                >
                  {selectedFillWord ?? '___'}
                </span>
                <span>{currentFill.afterBlank}</span>
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-medium text-[#78716A]">
              Select the French word that completes this sentence:
            </p>
            <div className="flex flex-wrap gap-2.5">
              {currentFill.options.map((word) => {
                const isPicked = selectedFillWord === word;
                const isWordCorrect = word === currentFill.correctAnswer;
                let style =
                  'bg-[#FAF6F0] border-[#DDD2C2] text-[#24211E] hover:bg-[#EFE7DA]';

                if (fillSubmitted) {
                  if (isWordCorrect) {
                    style = 'bg-[#EDF4EF] border-[#6BA07D] text-[#23533A]';
                  } else if (isPicked && !isWordCorrect) {
                    style = 'bg-[#FBF3E6] border-[#C99B4E] text-[#7C4A12]';
                  } else {
                    style = 'bg-[#FAF6F0] border-[#E6DDD0] text-[#78716A]';
                  }
                } else if (isPicked) {
                  style =
                    'bg-[#F6EAEB] border-[#6E1D2E] ring-2 ring-[#6E1D2E]/15 text-[#6E1D2E]';
                }

                return (
                  <button
                    key={word}
                    type="button"
                    disabled={fillSubmitted}
                    onClick={() => setSelectedFillWord(word)}
                    className={`min-h-[44px] px-4 py-2 text-base font-medium rounded-xl border transition-colors whitespace-nowrap shrink-0 ${
                      fillSubmitted ? 'cursor-default' : 'cursor-pointer'
                    } ${style}`}
                  >
                    {word}
                  </button>
                );
              })}
            </div>
          </div>

          {!fillSubmitted ? (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="text-xs text-[#78716A]">
                Select a word above, then submit your response.
              </span>
              <button
                type="button"
                disabled={selectedFillWord === null}
                onClick={handleSubmitFill}
                className="min-h-[44px] px-5 py-2 text-sm font-medium text-[#FAF6F0] bg-[#6E1D2E] hover:bg-[#581624] disabled:opacity-40 disabled:pointer-events-none rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Submit Answer
              </button>
            </div>
          ) : (
            <div
              className={`p-5 rounded-xl border space-y-3.5 ${
                isFillCorrect
                  ? 'bg-[#EDF4EF] border-[#BFD4C5]'
                  : 'bg-[#FBF3E6] border-[#E6CEA6]'
              }`}
            >
              <div
                className={`inline-flex items-center gap-2 text-sm font-semibold ${
                  isFillCorrect ? 'text-[#23533A]' : 'text-[#7C4A12]'
                }`}
              >
                {isFillCorrect ? (
                  <>
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Correct!</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Not quite right.</span>
                  </>
                )}
              </div>

              {!isFillCorrect && (
                <div className="bg-[#FDFBF7] border border-[#E6CEA6] rounded-lg p-3.5 space-y-1">
                  <p className="text-xs font-medium text-[#78716A]">
                    Expected French answer:
                  </p>
                  <p className="font-display text-lg font-semibold text-[#24211E]">
                    {currentFill.fullFrench}
                  </p>
                  <p className="text-xs font-mono text-[#6E1D2E]">
                    Pronunciation: {currentFill.pronunciation}
                  </p>
                </div>
              )}

              <p className="text-sm text-[#24211E] leading-relaxed">
                {currentFill.explanation}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  <AudioButton
                    text={currentFill.fullFrench}
                    rate={1}
                    label="Hear complete sentence"
                  />
                  <AudioButton
                    text={currentFill.fullFrench}
                    rate={0.75}
                    label="0.75×"
                  />
                </div>

                {!isFillCorrect && (
                  <button
                    type="button"
                    onClick={() => {
                      setFillSubmitted(false);
                      setSelectedFillWord(null);
                    }}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 text-sm font-medium text-[#24211E] bg-[#FDFBF7] border border-[#DDD2C2] hover:bg-[#EFE7DA] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Try again</span>
                  </button>
                )}
              </div>
            </div>
          )}

          <div className="pt-3 border-t border-[#E6DDD0] flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={fillIdx === 0}
              onClick={() => resetFillQuestion(Math.max(0, fillIdx - 1))}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 text-sm font-medium text-[#57524C] bg-[#EFE7DA] hover:bg-[#E5DAC8] disabled:opacity-40 disabled:pointer-events-none rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              onClick={() =>
                resetFillQuestion(
                  fillIdx + 1 >= fillBlankList.length ? 0 : fillIdx + 1,
                )
              }
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 text-sm font-medium text-[#FAF6F0] bg-[#6E1D2E] hover:bg-[#581624] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>
                {fillIdx + 1 >= fillBlankList.length ? 'Start over' : 'Next sentence'}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}
    </div>
  );
}

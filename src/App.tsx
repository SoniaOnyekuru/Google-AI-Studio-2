import { onAuthStateChanged, User } from 'firebase/auth';
import { useEffect, useRef, useState } from 'react';
import { AccountModal } from './components/AccountModal';
import { PhrasebookView } from './components/PhrasebookView';
import { PracticeView } from './components/PracticeView';
import { SentenceGuideView } from './components/SentenceGuideView';
import { SituationsView } from './components/SituationsView';
import { TopBar } from './components/TopBar';
import { DIALOGUE_SCENARIOS, SITUATIONS } from './data/curriculum';
import { auth, signInWithGoogle, signOutUser } from './firebase';
import { AppView, PracticeMode, SavedProgress, SituationId } from './types/french';
import {
  areProgressEqual,
  loadOrCreateCloudProgress,
  saveCloudProgress,
  subscribeToCloudProgress,
} from './utils/cloudProgress';
import { clearProgress, loadProgress, saveProgress } from './utils/storage';

export default function App() {
  const [progress, setProgress] = useState<SavedProgress>(() => loadProgress());
  const [user, setUser] = useState<User | null>(null);
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  const [activeView, setActiveView] = useState<AppView>('situations');
  const [selectedSituation, setSelectedSituation] = useState<SituationId | 'all'>('all');
  const [practiceMode, setPracticeMode] = useState<PracticeMode>('dialogue');
  const [activeDialogueId, setActiveDialogueId] = useState<string>('cafe-dialogue');
  const [practiceSituationFilter, setPracticeSituationFilter] = useState<
    SituationId | undefined
  >(undefined);

  const progressRef = useRef<SavedProgress>(progress);
  progressRef.current = progress;
  const cloudReadyUidRef = useRef<string | null>(null);
  const skipNextCloudSaveRef = useRef<boolean>(false);

  useEffect(() => {
    let unsubscribeSnapshot: (() => void) | null = null;
    let isMounted = true;

    const unsubscribeAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      if (unsubscribeSnapshot) {
        unsubscribeSnapshot();
        unsubscribeSnapshot = null;
      }

      if (!isMounted) return;
      setUser(firebaseUser);
      cloudReadyUidRef.current = null;
      setSyncError(null);

      if (!firebaseUser) {
        setIsSyncing(false);
        return;
      }

      setIsSyncing(true);
      try {
        const { progress: merged } = await loadOrCreateCloudProgress(
          firebaseUser.uid,
          progressRef.current,
        );
        if (!isMounted) return;
        cloudReadyUidRef.current = firebaseUser.uid;
        if (!areProgressEqual(merged, progressRef.current)) {
          skipNextCloudSaveRef.current = true;
          setProgress(merged);
        }

        unsubscribeSnapshot = subscribeToCloudProgress(
          firebaseUser.uid,
          (cloudProgress) => {
            if (!isMounted) return;
            if (!areProgressEqual(cloudProgress, progressRef.current)) {
              skipNextCloudSaveRef.current = true;
              setProgress(cloudProgress);
            }
          },
          () => {
            if (isMounted) {
              setSyncError(
                'Cloud sync encountered an issue. Local saving remains active.',
              );
            }
          },
        );
      } catch (err) {
        if (!isMounted) return;
        const message = err instanceof Error ? err.message : '';
        if (message.includes('Quota exceeded')) {
          setSyncError(
            'Daily cloud sync limit reached for today. Local saving remains active.',
          );
        } else {
          setSyncError(
            'Unable to sync with your cloud account right now. Local saving remains active.',
          );
        }
      } finally {
        if (isMounted) {
          setIsSyncing(false);
        }
      }
    });

    return () => {
      isMounted = false;
      unsubscribeAuth();
      if (unsubscribeSnapshot) {
        unsubscribeSnapshot();
      }
    };
  }, []);

  useEffect(() => {
    saveProgress(progress);

    if (skipNextCloudSaveRef.current) {
      skipNextCloudSaveRef.current = false;
      return;
    }

    if (user && cloudReadyUidRef.current === user.uid) {
      void saveCloudProgress(user.uid, progress).catch((err) => {
        const message = err instanceof Error ? err.message : '';
        if (message.includes('Quota exceeded')) {
          setSyncError(
            'Daily cloud sync limit reached for today. Local saving remains active.',
          );
        } else {
          setSyncError(
            'Could not save latest changes to your cloud account. Local saving remains active.',
          );
        }
      });
    }
  }, [progress, user]);

  const recordLastActivity = (
    view: AppView,
    label: string,
    extras?: {
      situationId?: SituationId;
      practiceMode?: PracticeMode;
      dialogueId?: string;
    },
  ) => {
    setProgress((prev) => ({
      ...prev,
      lastActivity: {
        view,
        label,
        situationId: extras?.situationId,
        practiceMode: extras?.practiceMode,
        dialogueId: extras?.dialogueId,
        updatedAt: new Date().toISOString(),
      },
    }));
  };

  const handleNavigate = (view: AppView, requestedPracticeMode?: PracticeMode) => {
    setActiveView(view);
    if (view === 'phrasebook') {
      recordLastActivity('phrasebook', 'Browsing Phrasebook', {
        situationId: selectedSituation === 'all' ? undefined : selectedSituation,
      });
    } else if (view === 'practice') {
      const nextMode = requestedPracticeMode ?? practiceMode;
      setPracticeMode(nextMode);
      setPracticeSituationFilter(undefined);
      const scenario = DIALOGUE_SCENARIOS.find((d) => d.id === activeDialogueId);
      const label =
        nextMode === 'dialogue'
          ? `Conversations & Translations: ${scenario?.title ?? 'At the Café'}`
          : 'Fill-in-the-Blank Exercises';
      recordLastActivity('practice', label, {
        practiceMode: nextMode,
        dialogueId: activeDialogueId,
      });
    } else if (view === 'guide') {
      recordLastActivity('guide', 'Reading Sentence Guide');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPhrasebook = (situationId?: SituationId) => {
    if (situationId) {
      const sit = SITUATIONS.find((s) => s.id === situationId);
      setSelectedSituation(situationId);
      recordLastActivity('phrasebook', sit?.title ?? 'Phrasebook', { situationId });
    } else {
      setSelectedSituation('all');
      recordLastActivity('phrasebook', 'Browsing Phrasebook');
    }
    setActiveView('phrasebook');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPracticeMode = (
    mode: PracticeMode,
    situationId?: SituationId,
  ) => {
    setPracticeMode(mode);
    setPracticeSituationFilter(situationId);

    if (mode === 'dialogue') {
      const matchingDialogue = situationId
        ? DIALOGUE_SCENARIOS.find((d) => d.situationId === situationId)
        : DIALOGUE_SCENARIOS[0];
      const targetDialogue = matchingDialogue ?? DIALOGUE_SCENARIOS[0];
      setActiveDialogueId(targetDialogue.id);
      recordLastActivity(
        'practice',
        `Conversations & Translations: ${targetDialogue.title}`,
        {
          situationId,
          practiceMode: 'dialogue',
          dialogueId: targetDialogue.id,
        },
      );
    } else {
      const sit = SITUATIONS.find((s) => s.id === situationId);
      const label = sit
        ? `Practice: ${sit.title}`
        : 'Fill-in-the-Blank Exercises';
      recordLastActivity('practice', label, {
        situationId,
        practiceMode: mode,
      });
    }

    setActiveView('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDialogue = () => {
    setPracticeSituationFilter(undefined);
    setPracticeMode('dialogue');
    setActiveDialogueId('cafe-dialogue');
    setActiveView('practice');
    recordLastActivity('practice', 'Dialogue: At the Café', {
      practiceMode: 'dialogue',
      dialogueId: 'cafe-dialogue',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTogglePractisedPhrase = (phraseId: string) => {
    setProgress((prev) => {
      const exists = prev.practisedPhraseIds.includes(phraseId);
      const nextIds = exists
        ? prev.practisedPhraseIds.filter((id) => id !== phraseId)
        : [...prev.practisedPhraseIds, phraseId];
      return {
        ...prev,
        practisedPhraseIds: nextIds,
      };
    });
  };

  const handleMarkHeardPhrase = (phraseId: string) => {
    setProgress((prev) => {
      if (prev.practisedPhraseIds.includes(phraseId)) {
        return prev;
      }
      return {
        ...prev,
        practisedPhraseIds: [...prev.practisedPhraseIds, phraseId],
      };
    });
  };

  const handleUpdateDialogueStep = (
    dialogueId: string,
    stepIndex: number,
    completed: boolean,
  ) => {
    const scenario = DIALOGUE_SCENARIOS.find((d) => d.id === dialogueId);
    setProgress((prev) => {
      const completedSet = new Set(prev.completedDialogueIds);
      if (completed) {
        completedSet.add(dialogueId);
      } else if (stepIndex === 0) {
        completedSet.delete(dialogueId);
      }

      return {
        ...prev,
        completedDialogueIds: Array.from(completedSet),
        dialogueStepById: {
          ...prev.dialogueStepById,
          [dialogueId]: stepIndex,
        },
        lastActivity: {
          view: 'practice',
          practiceMode: 'dialogue',
          dialogueId,
          label: `Dialogue: ${scenario?.title ?? 'Practice'}`,
          updatedAt: new Date().toISOString(),
        },
      };
    });
  };

  const handleRecordTranslation = (exerciseId: string, isCorrect: boolean) => {
    setProgress((prev) => {
      const completed = new Set(prev.completedTranslationIds);
      completed.add(exerciseId);
      const correct = new Set(prev.correctTranslationIds);
      if (isCorrect) {
        correct.add(exerciseId);
      }
      return {
        ...prev,
        completedTranslationIds: Array.from(completed),
        correctTranslationIds: Array.from(correct),
        lastActivity: {
          view: 'practice',
          practiceMode: 'dialogue',
          label: 'Conversations & Translations: Phrase Practice',
          updatedAt: new Date().toISOString(),
        },
      };
    });
  };

  const handleRecordFillBlank = (exerciseId: string, isCorrect: boolean) => {
    setProgress((prev) => {
      const completed = new Set(prev.completedFillBlankIds);
      completed.add(exerciseId);
      const correct = new Set(prev.correctFillBlankIds);
      if (isCorrect) {
        correct.add(exerciseId);
      }
      return {
        ...prev,
        completedFillBlankIds: Array.from(completed),
        correctFillBlankIds: Array.from(correct),
        lastActivity: {
          view: 'practice',
          practiceMode: 'fill-blank',
          label: 'Fill-in-the-Blank Exercises',
          updatedAt: new Date().toISOString(),
        },
      };
    });
  };

  const handleResumeLastActivity = () => {
    const last = progress.lastActivity;
    if (!last) return;
    if (last.situationId) {
      setSelectedSituation(last.situationId);
    }
    if (last.practiceMode) {
      setPracticeMode(last.practiceMode);
    }
    if (last.dialogueId) {
      setActiveDialogueId(last.dialogueId);
    }
    setActiveView(last.view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetProgress = () => {
    const fresh = clearProgress();
    setProgress(fresh);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#24211E]">
      <TopBar
        activeView={activeView}
        activePracticeMode={practiceMode}
        onNavigate={handleNavigate}
        onOpenDialogue={handleOpenDialogue}
        user={user}
        onOpenAccount={() => setAccountModalOpen(true)}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-14 pb-24 md:pb-14">
        {activeView === 'situations' && (
          <SituationsView
            progress={progress}
            user={user}
            onOpenAccount={() => setAccountModalOpen(true)}
            onOpenPhrasebook={handleOpenPhrasebook}
            onOpenPracticeMode={handleOpenPracticeMode}
            onOpenGuide={() => handleNavigate('guide')}
            onResumeLastActivity={handleResumeLastActivity}
            onResetProgress={handleResetProgress}
            onTogglePractisedPhrase={handleTogglePractisedPhrase}
          />
        )}

        {activeView === 'phrasebook' && (
          <PhrasebookView
            selectedSituation={selectedSituation}
            onSelectSituation={(sit) => {
              setSelectedSituation(sit);
              const found = SITUATIONS.find((s) => s.id === sit);
              recordLastActivity(
                'phrasebook',
                found ? found.title : 'All Phrases',
                { situationId: sit === 'all' ? undefined : sit },
              );
            }}
            progress={progress}
            onTogglePractisedPhrase={handleTogglePractisedPhrase}
            onMarkHeardPhrase={handleMarkHeardPhrase}
            onGoToPractice={(sit) => {
              if (sit) {
                handleOpenPracticeMode('dialogue', sit);
              } else {
                handleOpenPracticeMode('fill-blank');
              }
            }}
          />
        )}

        {activeView === 'practice' && (
          <PracticeView
            mode={practiceMode}
            onChangeMode={(nextMode) => {
              setPracticeMode(nextMode);
              setPracticeSituationFilter(undefined);
              const scenario = DIALOGUE_SCENARIOS.find(
                (d) => d.id === activeDialogueId,
              );
              const label =
                nextMode === 'dialogue'
                  ? `Conversations & Translations: ${scenario?.title ?? 'Practice'}`
                  : 'Fill-in-the-Blank Exercises';
              recordLastActivity('practice', label, {
                practiceMode: nextMode,
                dialogueId: activeDialogueId,
              });
            }}
            activeDialogueId={activeDialogueId}
            onChangeDialogueId={(dialogueId) => {
              setActiveDialogueId(dialogueId);
              const scenario = DIALOGUE_SCENARIOS.find((d) => d.id === dialogueId);
              recordLastActivity(
                'practice',
                `Conversations & Translations: ${scenario?.title ?? 'Practice'}`,
                { practiceMode: 'dialogue', dialogueId },
              );
            }}
            filterSituation={practiceSituationFilter}
            progress={progress}
            onUpdateDialogueStep={handleUpdateDialogueStep}
            onRecordTranslation={handleRecordTranslation}
            onRecordFillBlank={handleRecordFillBlank}
          />
        )}

        {activeView === 'guide' && (
          <SentenceGuideView
            onTryFillBlank={() => {
              handleOpenPracticeMode('fill-blank');
            }}
          />
        )}
      </main>

      <footer className="border-t border-[#E6DDD0] bg-[#FDFBF7] hidden md:block">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#78716A]">
          <span>Un Croissant, s&apos;il vous plaît · Practical French travel companion</span>
          <span>
            {user
              ? 'Progress synced to your optional account and saved locally.'
              : 'Progress saves locally in your browser — or sign up optionally to sync across devices.'}
          </span>
        </div>
      </footer>

      <AccountModal
        isOpen={accountModalOpen}
        onClose={() => setAccountModalOpen(false)}
        user={user}
        isSyncing={isSyncing}
        syncError={syncError}
        onSignInWithGoogle={async () => {
          await signInWithGoogle();
        }}
        onSignOut={async () => {
          await signOutUser();
        }}
      />
    </div>
  );
}

import { User } from 'firebase/auth';
import {
  ArrowRight,
  BookOpen,
  Coffee,
  Hand,
  MessageCircle,
  MessageSquare,
  PenLine,
  RotateCcw,
  Search,
  ShoppingBag,
  TrainFront,
  UserPlus,
  Volume2,
  X,
} from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { PHRASES, SITUATIONS } from '../data/curriculum';
import { PracticeMode, SavedProgress, SituationId } from '../types/french';
import { searchPhrases, SUGGESTED_SEARCH_KEYWORDS } from '../utils/search';
import { PhraseCard } from './PhraseCard';

interface SituationsViewProps {
  progress: SavedProgress;
  user: User | null;
  onOpenAccount: () => void;
  onOpenPhrasebook: (situationId?: SituationId) => void;
  onOpenPracticeMode: (mode: PracticeMode, situationId?: SituationId) => void;
  onOpenGuide: () => void;
  onResumeLastActivity: () => void;
  onResetProgress: () => void;
  onTogglePractisedPhrase: (phraseId: string) => void;
}

const HERO_IMAGE_PATH = '/src/assets/images/cafe_hero_backdrop_1795467336680.jpg';

const SITUATION_ICONS: Record<SituationId, typeof Hand> = {
  greetings: Hand,
  dining: Coffee,
  shopping: ShoppingBag,
  transport: TrainFront,
  everyday: MessageCircle,
};

export function SituationsView({
  progress,
  user,
  onOpenAccount,
  onOpenPhrasebook,
  onOpenPracticeMode,
  onOpenGuide,
  onResumeLastActivity,
  onResetProgress,
  onTogglePractisedPhrase,
}: SituationsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [heroImageBroken, setHeroImageBroken] = useState(false);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const searchInputRef = useRef<HTMLInputElement>(null);

  const situationTitleById = useMemo(
    () => Object.fromEntries(SITUATIONS.map((s) => [s.id, s.title])),
    [],
  );

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) {
      return [];
    }
    return searchPhrases(PHRASES, SITUATIONS, searchQuery);
  }, [searchQuery]);

  const handleTryAnotherSearch = () => {
    setSearchQuery('');
    searchInputRef.current?.focus();
  };

  const totalExercisesCompleted =
    progress.completedDialogueIds.length +
    progress.completedTranslationIds.length +
    progress.completedFillBlankIds.length;

  const hasSavedProgress =
    progress.practisedPhraseIds.length > 0 ||
    totalExercisesCompleted > 0 ||
    progress.lastActivity !== null;

  return (
    <div className="space-y-14 sm:space-y-16">
      {/* Welcome Hero Section with Parisian Café Background */}
      <section
        aria-label="Welcome"
        className="relative overflow-hidden rounded-3xl border border-[#DDD2C2] bg-[#FDFBF7]"
      >
        {!heroImageBroken && (
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <img
              src={HERO_IMAGE_PATH}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setHeroImageBroken(true)}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#FAF6F0]/95 via-[#FAF6F0]/88 to-[#FAF6F0]/75 lg:bg-gradient-to-r lg:from-[#FAF6F0] lg:via-[#FAF6F0]/92 lg:to-[#FAF6F0]/45" />
          </div>
        )}

        <div className="relative z-10 p-6 sm:p-10 lg:p-12 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm font-medium text-[#6E1D2E]">
                Your Parisian travel companion
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#24211E] leading-[1.14] text-balance">
                Speak French with confidence in everyday moments.
              </h1>
              <div className="space-y-3 text-base sm:text-lg text-[#3E3934] leading-relaxed max-w-2xl">
                <p>
                  <strong className="font-semibold text-[#24211E]">
                    Un Croissant, s&apos;il vous plaît
                  </strong>{' '}
                  is built for English-speaking visitors with little or no French who want practical help on the go—not an intimidating language course.
                </p>
                <p className="text-sm sm:text-base text-[#57524C]">
                  Look up polite expressions in seconds, see how French sentences are put together, listen at normal or slower speeds, and rehearse realistic café, train, and shop interactions before speaking aloud.
                </p>
              </div>
            </div>

            <aside className="lg:col-span-5 bg-[#FDFBF7]/95 backdrop-blur-sm border border-[#DDD2C2] rounded-2xl p-6 sm:p-7 space-y-5">
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#6E1D2E]">
                  Designed for travel
                </p>
                <h2 className="font-display text-xl font-semibold text-[#24211E]">
                  Calm, fast, and practical
                </h2>
              </div>

              <ul className="space-y-4 text-sm text-[#57524C]">
                <li className="flex items-start gap-3">
                  <Search
                    className="w-4 h-4 text-[#6E1D2E] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-medium text-[#24211E]">
                      Instant lookup:
                    </strong>{' '}
                    Find phrases by English keyword or real-world situation while standing in a queue.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Volume2
                    className="w-4 h-4 text-[#6E1D2E] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-medium text-[#24211E]">
                      Clear pronunciation:
                    </strong>{' '}
                    Easy English phonetic spelling plus one-tap normal and 0.75× slow audio.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <BookOpen
                    className="w-4 h-4 text-[#6E1D2E] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-medium text-[#24211E]">
                      Automatic local saving:
                    </strong>{' '}
                    Close or refresh anytime and pick up where you left off—no account required.
                  </span>
                </li>
              </ul>

              <div className="pt-3 border-t border-[#E6DDD0] flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-[#57524C]">
                  {user
                    ? `Signed in as ${user.displayName?.split(' ')[0] || 'Traveller'} · Synced`
                    : 'Want to sync across devices?'}
                </span>
                <button
                  type="button"
                  onClick={onOpenAccount}
                  className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium text-[#6E1D2E] bg-[#F6EAEB] hover:bg-[#EED9DC] border border-[#DFC2C7] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <UserPlus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{user ? 'Manage account' : 'Optional sign up'}</span>
                </button>
              </div>
            </aside>
          </div>

          <div className="max-w-2xl space-y-2">
            <label htmlFor="home-phrase-search" className="sr-only">
              Search French or English phrases
            </label>
            <div className="relative">
              <Search
                className="w-5 h-5 text-[#78716A] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                id="home-phrase-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search any phrase or keyword... (e.g., coffee, menu, ticket, card)"
                className="w-full min-h-[52px] pl-12 pr-11 py-3.5 bg-[#FDFBF7]/95 border border-[#D4C7B4] rounded-xl text-base text-[#24211E] placeholder:text-[#78716A] focus:outline-none focus:bg-[#FDFBF7] focus:border-[#6E1D2E] focus:ring-2 focus:ring-[#6E1D2E]/15 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] flex items-center justify-center text-[#57524C] hover:text-[#24211E] rounded-lg cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {searchQuery.trim() !== '' && (
        <section aria-label="Search results" className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold text-[#24211E]">
              Matching phrases ({searchResults.length})
            </h2>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="min-h-[40px] px-3 py-1.5 text-sm font-medium text-[#6E1D2E] hover:text-[#581624] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Clear search
            </button>
          </div>

          {searchResults.length === 0 ? (
            <div className="bg-[#FDFBF7] border border-[#DDD2C2] rounded-2xl p-8 sm:p-10 text-center space-y-5">
              <div className="space-y-2 max-w-lg mx-auto">
                <p className="font-display text-xl font-semibold text-[#24211E]">
                  No phrases matched &ldquo;{searchQuery}&rdquo;
                </p>
                <p className="text-sm sm:text-base text-[#57524C]">
                  Try a simpler English word or everyday travel keyword, or pick one below to search right away.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2">
                {SUGGESTED_SEARCH_KEYWORDS.map((keyword) => (
                  <button
                    key={keyword}
                    type="button"
                    onClick={() => setSearchQuery(keyword)}
                    className="min-h-[40px] px-3.5 py-1.5 text-sm font-medium text-[#24211E] bg-[#EFE7DA] hover:bg-[#E5DAC8] border border-[#DDD2C2] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {keyword}
                  </button>
                ))}
              </div>

              <div>
                <button
                  type="button"
                  onClick={handleTryAnotherSearch}
                  className="min-h-[44px] px-5 py-2 text-sm font-medium text-[#FAF6F0] bg-[#6E1D2E] hover:bg-[#581624] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Clear search and try again
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {searchResults.map((phrase) => (
                <PhraseCard
                  key={phrase.id}
                  phrase={phrase}
                  situationTitle={situationTitleById[phrase.situationId] ?? ''}
                  isPractised={progress.practisedPhraseIds.includes(phrase.id)}
                  onTogglePractised={onTogglePractisedPhrase}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {hasSavedProgress && searchQuery.trim() === '' && (
        <section
          aria-label="Saved learning progress"
          className="bg-[#EFE7DA] border border-[#DDD2C2] rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
        >
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#57524C]">
              <span className="font-medium text-[#24211E]">Continue Learning</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {progress.practisedPhraseIds.length}/{PHRASES.length} phrases practised
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {totalExercisesCompleted} exercises completed
              </span>
            </div>
            <p className="font-display text-lg sm:text-xl font-semibold text-[#24211E]">
              {progress.lastActivity
                ? progress.lastActivity.label
                : user
                  ? 'Your progress is synced to your account'
                  : 'Your progress is saved on this device'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {progress.lastActivity && (
              <button
                type="button"
                onClick={onResumeLastActivity}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 text-sm font-medium text-[#FAF6F0] bg-[#6E1D2E] hover:bg-[#581624] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E1D2E]"
              >
                <span>Resume</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 text-sm font-medium text-[#57524C] hover:text-[#24211E] hover:bg-[#E5DAC8] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Reset</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                  }}
                  className="min-h-[44px] px-3.5 py-2 text-sm font-medium text-[#6E1D2E] bg-[#F6EAEB] hover:bg-[#EED9DC] border border-[#DFC2C7] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Confirm reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="min-h-[44px] px-3 py-2 text-sm font-medium text-[#57524C] hover:bg-[#E5DAC8] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {searchQuery.trim() === '' && (
        <>
          {/* Main Features Section */}
          <section aria-label="Main features" className="space-y-6">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-medium text-[#6E1D2E]">
                What you can do here
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#24211E]">
                Three Simple Ways to Prepare
              </h2>
              <p className="text-sm sm:text-base text-[#57524C]">
                Move at your own pace—look up expressions when you need them, practise sentence structure, or rehearse full exchanges.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <article className="bg-[#FDFBF7] border border-[#DDD2C2] rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors duration-150 hover:border-[#C9B9A3]">
                <div className="space-y-4">
                  <div className="w-11 h-11 rounded-xl bg-[#EFE7DA] border border-[#E2D6C3] flex items-center justify-center text-[#6E1D2E]">
                    <BookOpen className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-semibold text-[#24211E]">
                      Phrasebook
                    </h3>
                    <p className="text-sm sm:text-base text-[#57524C] leading-relaxed">
                      Browse everyday phrases by situation with plain-English pronunciation, cultural notes, word-order hints, and normal or slow audio.
                    </p>
                  </div>
                </div>
                <div className="pt-4 border-t border-[#E6DDD0]">
                  <button
                    type="button"
                    onClick={() => onOpenPhrasebook()}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-sm font-medium text-[#FAF6F0] bg-[#6E1D2E] hover:bg-[#581624] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E1D2E]"
                  >
                    <span>Open Phrasebook</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>

              <article className="bg-[#FDFBF7] border border-[#DDD2C2] rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors duration-150 hover:border-[#C9B9A3]">
                <div className="space-y-4">
                  <div className="w-11 h-11 rounded-xl bg-[#EFE7DA] border border-[#E2D6C3] flex items-center justify-center text-[#6E1D2E]">
                    <PenLine className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-semibold text-[#24211E]">
                      Practice
                    </h3>
                    <p className="text-sm sm:text-base text-[#57524C] leading-relaxed">
                      Build confidence with fill-in-the-blank sentence exercises focused on polite verbs, word positioning, and everyday shortcuts.
                    </p>
                  </div>
                </div>
                <div className="pt-4 border-t border-[#E6DDD0]">
                  <button
                    type="button"
                    onClick={() => onOpenPracticeMode('fill-blank')}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-sm font-medium text-[#FAF6F0] bg-[#6E1D2E] hover:bg-[#581624] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E1D2E]"
                  >
                    <span>Start Practice</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>

              <article className="bg-[#FDFBF7] border border-[#DDD2C2] rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors duration-150 hover:border-[#C9B9A3]">
                <div className="space-y-4">
                  <div className="w-11 h-11 rounded-xl bg-[#EFE7DA] border border-[#E2D6C3] flex items-center justify-center text-[#6E1D2E]">
                    <MessageSquare className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-semibold text-[#24211E]">
                      Conversations
                    </h3>
                    <p className="text-sm sm:text-base text-[#57524C] leading-relaxed">
                      Step through realistic café, train station, and bookshop dialogues and practise translating everyday phrases into French.
                    </p>
                  </div>
                </div>
                <div className="pt-4 border-t border-[#E6DDD0]">
                  <button
                    type="button"
                    onClick={() => onOpenPracticeMode('dialogue')}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-sm font-medium text-[#FAF6F0] bg-[#6E1D2E] hover:bg-[#581624] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E1D2E]"
                  >
                    <span>Try Conversations</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            </div>
          </section>

          {/* Everyday Travel Situations with Parisian Scenes */}
          <section aria-label="Travel situations" className="space-y-6">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-[#6E1D2E]">
                Browse by moment
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#24211E]">
                Choose a Situation
              </h2>
              <p className="text-sm sm:text-base text-[#57524C]">
                Jump straight to the phrases or dialogue for where you are right now.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
              {SITUATIONS.map((situation, index) => {
                const Icon = SITUATION_ICONS[situation.id];
                const phrasesInSituation = PHRASES.filter(
                  (p) => p.situationId === situation.id,
                );
                const practisedCount = phrasesInSituation.filter((p) =>
                  progress.practisedPhraseIds.includes(p.id),
                ).length;
                const isImageBroken = Boolean(brokenImages[situation.id]);
                const spanClasses =
                  index < 2
                    ? 'md:col-span-1 lg:col-span-3'
                    : index === 4
                      ? 'md:col-span-2 lg:col-span-2'
                      : 'md:col-span-1 lg:col-span-2';

                return (
                  <article
                    key={situation.id}
                    className={`bg-[#FDFBF7] border border-[#DDD2C2] rounded-2xl overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:border-[#C9B9A3] ${spanClasses}`}
                  >
                    <div>
                      <div className="aspect-[4/3] bg-[#EFE7DA] overflow-hidden border-b border-[#E6DDD0]">
                        {isImageBroken ? (
                          <div className="w-full h-full flex flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-[#FAF6F0] to-[#EFE7DA] text-[#6E1D2E] p-6 text-center">
                            <Icon className="w-8 h-8" strokeWidth={1.75} aria-hidden="true" />
                            <span className="font-display text-lg font-semibold text-[#24211E]">
                              {situation.title}
                            </span>
                          </div>
                        ) : (
                          <img
                            src={situation.imagePath}
                            alt={situation.imageAlt}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setBrokenImages((prev) => ({
                                ...prev,
                                [situation.id]: true,
                              }))
                            }
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>

                      <div className="p-6 sm:p-7 space-y-3">
                        <div className="flex items-center gap-2 text-xs text-[#78716A] tabular-nums">
                          <span>{phrasesInSituation.length} phrases</span>
                          <span aria-hidden="true">·</span>
                          <span>{practisedCount} practised</span>
                        </div>

                        <div className="space-y-1.5">
                          <h3 className="font-display text-2xl font-semibold text-[#24211E] leading-snug">
                            {situation.title}
                          </h3>
                          <p className="text-sm sm:text-base text-[#57524C] leading-relaxed">
                            {situation.subtitle}
                          </p>
                        </div>

                        <p className="text-sm text-[#78716A] leading-relaxed pt-0.5">
                          {situation.tip}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-4 border-t border-[#E6DDD0] flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenPhrasebook(situation.id)}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-sm font-medium text-[#24211E] bg-[#EFE7DA] hover:bg-[#E5DAC8] border border-[#DDD2C2] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E1D2E]"
                      >
                        <span>View phrases</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenPracticeMode('dialogue', situation.id)}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 text-sm font-medium text-[#6E1D2E] hover:bg-[#F6EAEB] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E1D2E]"
                      >
                        <span>Practise</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Sentence Guide Callout */}
          <section
            aria-label="How French sentences work"
            className="bg-[#FDFBF7] border border-[#DDD2C2] rounded-2xl p-6 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-medium text-[#6E1D2E]">
                Quick Sentence Guide
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#24211E]">
                How French Sentences Work
              </h2>
              <p className="text-sm sm:text-base text-[#57524C] leading-relaxed">
                French follows the same <span className="font-semibold text-[#24211E]">Subject + Verb + Object</span> order as English, uses three simple shortcuts in conversation, and needs no separate &ldquo;-ing&rdquo; word.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenGuide}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-medium text-[#24211E] bg-[#EFE7DA] hover:bg-[#E5DAC8] border border-[#DDD2C2] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E1D2E]"
            >
              <span>Read Sentence Guide</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </section>
        </>
      )}
    </div>
  );
}

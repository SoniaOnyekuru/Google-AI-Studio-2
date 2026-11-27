import { ArrowLeft, ArrowRight, Search, X } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { PHRASES, SITUATIONS } from '../data/curriculum';
import { SavedProgress, SituationId } from '../types/french';
import { searchPhrases, SUGGESTED_SEARCH_KEYWORDS } from '../utils/search';
import { PhraseCard } from './PhraseCard';

interface PhrasebookViewProps {
  selectedSituation: SituationId | 'all';
  onSelectSituation: (situationId: SituationId | 'all') => void;
  progress: SavedProgress;
  onTogglePractisedPhrase: (phraseId: string) => void;
  onMarkHeardPhrase: (phraseId: string) => void;
  onGoToPractice: (situationId?: SituationId) => void;
}

export function PhrasebookView({
  selectedSituation,
  onSelectSituation,
  progress,
  onTogglePractisedPhrase,
  onMarkHeardPhrase,
  onGoToPractice,
}: PhrasebookViewProps) {
  const [query, setQuery] = useState('');
  const [expandAllStructure, setExpandAllStructure] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const situationTitleById = useMemo(
    () => Object.fromEntries(SITUATIONS.map((s) => [s.id, s.title])),
    [],
  );

  const activeIndex = useMemo(
    () => SITUATIONS.findIndex((s) => s.id === selectedSituation),
    [selectedSituation],
  );

  const activeSituationObj = activeIndex >= 0 ? SITUATIONS[activeIndex] : null;
  const prevSituation = activeIndex > 0 ? SITUATIONS[activeIndex - 1] : null;
  const nextSituation =
    activeIndex >= 0 && activeIndex < SITUATIONS.length - 1
      ? SITUATIONS[activeIndex + 1]
      : null;

  const allCategoryMatches = useMemo(
    () => searchPhrases(PHRASES, SITUATIONS, query),
    [query],
  );

  const filteredPhrases = useMemo(() => {
    if (selectedSituation === 'all') {
      return allCategoryMatches;
    }
    return allCategoryMatches.filter(
      (phrase) => phrase.situationId === selectedSituation,
    );
  }, [allCategoryMatches, selectedSituation]);

  const handleSwitchCategory = (id: SituationId | 'all') => {
    onSelectSituation(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTryAgain = () => {
    setQuery('');
    searchInputRef.current?.focus();
  };

  return (
    <div className="space-y-9">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#6E1D2E]">
            Travel Phrasebook
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#24211E]">
            {activeSituationObj ? activeSituationObj.title : 'All Categories'}
          </h1>
          <p className="text-base text-[#57524C] max-w-2xl">
            {activeSituationObj
              ? activeSituationObj.subtitle
              : 'Browse all five everyday categories with English meanings, French translations, simplified pronunciation, and when to use each phrase.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            onGoToPractice(
              selectedSituation === 'all' ? undefined : selectedSituation,
            )
          }
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-sm font-medium text-[#FAF6F0] bg-[#6E1D2E] hover:bg-[#581624] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E1D2E]"
        >
          <span>Practise these phrases</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Category Navigation */}
      <div className="space-y-4">
        <div
          role="tablist"
          aria-label="Filter phrases by category"
          className="flex flex-wrap items-center gap-2 p-1.5 bg-[#EFE7DA] rounded-xl border border-[#DDD2C2]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedSituation === 'all'}
            onClick={() => onSelectSituation('all')}
            className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedSituation === 'all'
                ? 'bg-[#FDFBF7] text-[#6E1D2E] shadow-xs'
                : 'text-[#57524C] hover:text-[#24211E]'
            }`}
          >
            All ({PHRASES.length})
          </button>
          {SITUATIONS.map((sit) => {
            const count = PHRASES.filter((p) => p.situationId === sit.id).length;
            const isSelected = selectedSituation === sit.id;
            return (
              <button
                key={sit.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectSituation(sit.id)}
                className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#FDFBF7] text-[#6E1D2E] shadow-xs'
                    : 'text-[#57524C] hover:text-[#24211E]'
                }`}
              >
                {sit.title} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-xl">
            <label htmlFor="phrasebook-search" className="sr-only">
              Search English phrases and keywords
            </label>
            <Search
              className="w-4 h-4 text-[#78716A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              id="phrasebook-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search English phrases or keywords (e.g., coffee, menu, ticket, pay)..."
              className="w-full min-h-[46px] pl-10 pr-10 py-2.5 bg-[#EFE7DA] border border-[#DDD2C2] rounded-xl text-sm sm:text-base text-[#24211E] placeholder:text-[#78716A] focus:outline-none focus:bg-[#FDFBF7] focus:border-[#6E1D2E] focus:ring-2 focus:ring-[#6E1D2E]/15 transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={handleTryAgain}
                aria-label="Clear search"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] flex items-center justify-center text-[#57524C] hover:text-[#24211E] rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setExpandAllStructure((prev) => !prev)}
            aria-pressed={expandAllStructure}
            className={`min-h-[44px] px-4 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto ${
              expandAllStructure
                ? 'bg-[#F6EAEB] text-[#6E1D2E] border-[#DFC2C7]'
                : 'bg-[#FDFBF7] text-[#57524C] border-[#DDD2C2] hover:bg-[#EFE7DA]'
            }`}
          >
            {expandAllStructure ? 'Hide word order' : 'Show all word orders'}
          </button>
        </div>
      </div>

      {activeSituationObj && (
        <div className="bg-[#EFE7DA] border border-[#DDD2C2] rounded-xl px-5 py-3.5 text-sm text-[#57524C]">
          <span className="font-semibold text-[#24211E]">Category tip:</span>{' '}
          {activeSituationObj.tip}
        </div>
      )}

      {filteredPhrases.length === 0 ? (
        <div className="bg-[#FDFBF7] border border-[#DDD2C2] rounded-2xl p-8 sm:p-10 text-center space-y-5">
          <div className="space-y-2 max-w-lg mx-auto">
            <p className="font-display text-xl font-semibold text-[#24211E]">
              No phrases matched &ldquo;{query}&rdquo;
              {activeSituationObj ? ` in ${activeSituationObj.title}` : ''}.
            </p>
            <p className="text-sm sm:text-base text-[#57524C]">
              {activeSituationObj && allCategoryMatches.length > 0
                ? `We found ${allCategoryMatches.length} matching ${
                    allCategoryMatches.length === 1 ? 'phrase' : 'phrases'
                  } in other categories, or you can try a different keyword below.`
                : 'Try searching a common English word or travel keyword, or tap one of the suggestions below.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {SUGGESTED_SEARCH_KEYWORDS.map((keyword) => (
              <button
                key={keyword}
                type="button"
                onClick={() => {
                  onSelectSituation('all');
                  setQuery(keyword);
                }}
                className="min-h-[40px] px-3.5 py-1.5 text-sm font-medium text-[#24211E] bg-[#EFE7DA] hover:bg-[#E5DAC8] border border-[#DDD2C2] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {keyword}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {activeSituationObj && allCategoryMatches.length > 0 && (
              <button
                type="button"
                onClick={() => onSelectSituation('all')}
                className="min-h-[44px] px-5 py-2 text-sm font-medium text-[#FAF6F0] bg-[#6E1D2E] hover:bg-[#581624] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Search all categories ({allCategoryMatches.length})
              </button>
            )}
            <button
              type="button"
              onClick={handleTryAgain}
              className={`min-h-[44px] px-5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSituationObj && allCategoryMatches.length > 0
                  ? 'text-[#24211E] bg-[#EFE7DA] hover:bg-[#E5DAC8] border border-[#DDD2C2]'
                  : 'text-[#FAF6F0] bg-[#6E1D2E] hover:bg-[#581624]'
              }`}
            >
              Clear search and try again
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredPhrases.map((phrase) => (
            <PhraseCard
              key={`${phrase.id}-${expandAllStructure ? 'open' : 'closed'}`}
              phrase={phrase}
              situationTitle={situationTitleById[phrase.situationId] ?? ''}
              isPractised={progress.practisedPhraseIds.includes(phrase.id)}
              defaultShowStructure={expandAllStructure}
              onTogglePractised={onTogglePractisedPhrase}
              onMarkHeard={onMarkHeardPhrase}
            />
          ))}
        </div>
      )}

      {activeSituationObj && (
        <nav
          aria-label="Category step navigation"
          className="pt-4 border-t border-[#E6DDD0] flex flex-wrap items-center justify-between gap-3"
        >
          {prevSituation ? (
            <button
              type="button"
              onClick={() => handleSwitchCategory(prevSituation.id)}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 text-sm font-medium text-[#24211E] bg-[#EFE7DA] hover:bg-[#E5DAC8] border border-[#DDD2C2] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{prevSituation.title}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleSwitchCategory('all')}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 text-sm font-medium text-[#57524C] hover:text-[#24211E] hover:bg-[#EFE7DA] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>All Categories</span>
            </button>
          )}

          {nextSituation ? (
            <button
              type="button"
              onClick={() => handleSwitchCategory(nextSituation.id)}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 text-sm font-medium text-[#FAF6F0] bg-[#6E1D2E] hover:bg-[#581624] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Next: {nextSituation.title}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleSwitchCategory('all')}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 text-sm font-medium text-[#FAF6F0] bg-[#6E1D2E] hover:bg-[#581624] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>View all categories</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </nav>
      )}
    </div>
  );
}

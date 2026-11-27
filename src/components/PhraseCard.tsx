import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { PhraseItem } from '../types/french';
import { AudioButton } from './AudioButton';
import { StructureBreakdown } from './StructureBreakdown';

interface PhraseCardProps {
  phrase: PhraseItem;
  situationTitle: string;
  isPractised: boolean;
  defaultShowStructure?: boolean;
  onTogglePractised: (phraseId: string) => void;
  onMarkHeard?: (phraseId: string) => void;
}

export function PhraseCard({
  phrase,
  situationTitle,
  isPractised,
  defaultShowStructure = false,
  onTogglePractised,
  onMarkHeard,
}: PhraseCardProps) {
  const [showStructure, setShowStructure] = useState(defaultShowStructure);
  const hasStructure = Boolean(phrase.structureTokens && phrase.structureTokens.length > 0);

  return (
    <article className="bg-[#FDFBF7] border border-[#DDD2C2] rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5 transition-colors duration-150 hover:border-[#C9B9A3]">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3 text-xs text-[#78716A]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="truncate">{situationTitle}</span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap shrink-0 text-[#57524C] font-medium">
              {phrase.patternTag}
            </span>
          </div>
          {isPractised && (
            <span className="inline-flex items-center gap-1 text-[#23533A] font-medium whitespace-nowrap shrink-0">
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              Practised
            </span>
          )}
        </div>

        <div className="space-y-1.5">
          <p className="text-base font-medium text-[#57524C]">{phrase.english}</p>
          <h3 className="font-display text-2xl sm:text-[1.7rem] font-semibold text-[#24211E] leading-snug">
            {phrase.french}
          </h3>
        </div>

        <div className="bg-[#FAF6F0] border border-[#E6DDD0] rounded-xl px-4 py-3 space-y-2">
          <div className="text-sm text-[#57524C]">
            <span className="font-medium text-[#78716A] mr-2">Pronunciation:</span>
            <span className="font-mono text-[#6E1D2E] font-medium">
              {phrase.pronunciation}
            </span>
          </div>

          {phrase.note && (
            <p className="text-sm text-[#57524C] leading-relaxed">
              <span className="font-medium text-[#24211E] mr-1.5">When to use:</span>
              {phrase.note}
            </p>
          )}
        </div>

        {hasStructure && showStructure && phrase.structureTokens && (
          <StructureBreakdown
            tokens={phrase.structureTokens}
            summary={phrase.structureSummary}
          />
        )}
      </div>

      <div className="pt-4 border-t border-[#E6DDD0] flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <AudioButton
            text={phrase.french}
            rate={1}
            label="Listen"
            variant="primary"
            onPlayed={() => onMarkHeard?.(phrase.id)}
          />
          <AudioButton
            text={phrase.french}
            rate={0.75}
            label="0.75×"
            variant="secondary"
            onPlayed={() => onMarkHeard?.(phrase.id)}
          />
        </div>

        <div className="flex items-center gap-2">
          {hasStructure && (
            <button
              type="button"
              onClick={() => setShowStructure((prev) => !prev)}
              aria-expanded={showStructure}
              className="inline-flex items-center gap-1 min-h-[44px] px-3 py-2 text-xs sm:text-sm font-medium text-[#57524C] hover:text-[#24211E] hover:bg-[#EFE7DA] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E1D2E]"
            >
              <span>Word order</span>
              {showStructure ? (
                <ChevronUp className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => onTogglePractised(phrase.id)}
            aria-pressed={isPractised}
            className={`inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E1D2E] ${
              isPractised
                ? 'bg-[#EDF4EF] text-[#23533A] border-[#BFD4C5] hover:bg-[#E1ECE4]'
                : 'bg-[#FAF6F0] text-[#57524C] border-[#DDD2C2] hover:bg-[#EFE7DA]'
            }`}
          >
            <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{isPractised ? 'Practised' : 'Mark practised'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

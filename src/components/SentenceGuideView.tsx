import { ArrowRight } from 'lucide-react';
import { CORE_GRAMMAR_RULES, WORD_DISTINCTIONS } from '../data/curriculum';
import { AudioButton } from './AudioButton';
import { StructureBreakdown } from './StructureBreakdown';

interface SentenceGuideViewProps {
  onTryFillBlank: () => void;
}

export function SentenceGuideView({ onTryFillBlank }: SentenceGuideViewProps) {
  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#24211E]">
            How French Sentences Work
          </h1>
          <p className="text-base text-[#57524C] leading-relaxed">
            You do not need a full grammar course to speak clearly. Keep these core patterns and everyday distinctions in mind when ordering, asking directions, and paying.
          </p>
        </div>

        <button
          type="button"
          onClick={onTryFillBlank}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-sm font-medium text-[#FAF6F0] bg-[#6E1D2E] hover:bg-[#581624] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
        >
          <span>Practise word order</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <section aria-label="Core grammar rules" className="space-y-6">
        {CORE_GRAMMAR_RULES.map((rule) => (
          <article
            key={rule.id}
            className="bg-[#FDFBF7] border border-[#DDD2C2] rounded-2xl p-6 sm:p-9 space-y-6"
          >
            <div className="space-y-2 max-w-3xl">
              <h2 className="font-display text-2xl font-semibold text-[#24211E]">
                {rule.number}. {rule.title}
              </h2>
              <p className="text-base text-[#24211E] leading-relaxed">{rule.summary}</p>
              <p className="text-sm text-[#57524C]">{rule.keyTakeaway}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2">
              {rule.examples.map((ex) => (
                <div
                  key={ex.french}
                  className="bg-[#FAF6F0] border border-[#DDD2C2] rounded-xl p-5 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-display text-xl font-semibold text-[#24211E]">
                          {ex.french}
                        </p>
                        <p className="text-sm font-medium text-[#57524C] mt-0.5">
                          {ex.english}
                        </p>
                        <p className="text-xs font-mono text-[#6E1D2E] mt-1">
                          {ex.pronunciation}
                        </p>
                      </div>
                      <AudioButton text={ex.french} rate={1} label="Listen" />
                    </div>

                    {ex.tokens && <StructureBreakdown tokens={ex.tokens} />}
                  </div>

                  <p className="text-xs sm:text-sm text-[#57524C] leading-relaxed">
                    {ex.explanation}
                  </p>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section aria-label="Key everyday word distinctions" className="space-y-5">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-semibold text-[#24211E]">
            Everyday Word Distinctions
          </h2>
          <p className="text-sm sm:text-base text-[#57524C]">
            Small word choices that make a big difference in cafés, restaurants, and train stations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {WORD_DISTINCTIONS.map((item) => (
            <article
              key={item.id}
              className="bg-[#FDFBF7] border border-[#DDD2C2] rounded-2xl p-6 space-y-3"
            >
              <h3 className="font-display text-xl font-semibold text-[#24211E]">
                {item.pair}
              </h3>
              <p className="text-sm text-[#57524C] leading-relaxed">
                {item.explanation}
              </p>
              <div className="pt-3 border-t border-[#E6DDD0] space-y-2.5">
                {item.examples.map((ex) => (
                  <div
                    key={ex.french}
                    className="flex items-center justify-between gap-3 text-sm"
                  >
                    <div>
                      <span className="font-semibold text-[#24211E]">{ex.french}</span>{' '}
                      <span className="text-[#57524C]">— {ex.english}</span>
                    </div>
                    <AudioButton text={ex.french} rate={1} label="Listen" />
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

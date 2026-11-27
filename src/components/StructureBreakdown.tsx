import { StructureToken, TokenRole } from '../types/french';

interface StructureBreakdownProps {
  tokens: StructureToken[];
  summary?: string;
}

const ROLE_STYLES: Record<TokenRole, string> = {
  subject: 'bg-[#F6EAEB] border-[#DFC2C7] text-[#4C1320]',
  verb: 'bg-[#EFE7DA] border-[#D7C9B4] text-[#24211E]',
  object: 'bg-[#EDF4EF] border-[#BFD4C5] text-[#1E4430]',
  question: 'bg-[#FBF3E6] border-[#E6CEA6] text-[#5F380B]',
  location: 'bg-[#EFE7DA] border-[#D7C9B4] text-[#24211E]',
  method: 'bg-[#EFE7DA] border-[#D7C9B4] text-[#24211E]',
  polite: 'bg-[#FAF6F0] border-[#DDD2C2] text-[#24211E]',
  connector: 'bg-[#FAF6F0] border-[#DDD2C2] text-[#24211E]',
};

export function StructureBreakdown({ tokens, summary }: StructureBreakdownProps) {
  return (
    <div className="pt-3.5 border-t border-[#E6DDD0] space-y-2.5">
      <div className="flex flex-wrap gap-2">
        {tokens.map((token, idx) => (
          <div
            key={`${token.text}-${idx}`}
            className={`px-3 py-1.5 rounded-lg border ${ROLE_STYLES[token.role]}`}
          >
            <div className="text-sm font-semibold leading-snug">{token.text}</div>
            <div className="text-[11px] font-medium text-[#57524C] leading-tight mt-0.5">
              {token.label}
            </div>
          </div>
        ))}
      </div>
      {summary && (
        <p className="text-xs text-[#57524C] leading-relaxed">{summary}</p>
      )}
    </div>
  );
}

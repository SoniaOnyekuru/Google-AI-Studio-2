import { Volume2 } from 'lucide-react';
import { useState } from 'react';
import { isSpeechSupported, speakFrench } from '../utils/speech';

interface AudioButtonProps {
  text: string;
  rate?: 1 | 0.75;
  label?: string;
  variant?: 'primary' | 'secondary';
  onPlayed?: () => void;
}

export function AudioButton({
  text,
  rate = 1,
  label,
  variant = 'secondary',
  onPlayed,
}: AudioButtonProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  const handlePlay = () => {
    if (!isSpeechSupported()) {
      setUnavailable(true);
      return;
    }
    setUnavailable(false);
    speakFrench(
      text,
      rate,
      () => setIsSpeaking(true),
      () => {
        setIsSpeaking(false);
        onPlayed?.();
      },
      () => {
        setIsSpeaking(false);
        setUnavailable(true);
      },
    );
  };

  const displayLabel = unavailable
    ? 'Audio unavailable'
    : isSpeaking
      ? 'Playing'
      : (label ?? (rate === 0.75 ? 'Slow 0.75×' : 'Listen'));

  const baseStyle =
    variant === 'primary'
      ? 'bg-[#6E1D2E] text-[#FAF6F0] hover:bg-[#581624] border border-[#6E1D2E]'
      : isSpeaking
        ? 'bg-[#F6EAEB] text-[#6E1D2E] border border-[#DFC2C7]'
        : 'bg-[#EFE7DA] text-[#24211E] hover:bg-[#E5DAC8] border border-[#DDD2C2]';

  return (
    <button
      type="button"
      onClick={handlePlay}
      aria-label={`Play French pronunciation for ${text} at ${rate === 0.75 ? 'slower' : 'normal'} speed`}
      className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E1D2E] ${baseStyle}`}
    >
      <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{displayLabel}</span>
    </button>
  );
}

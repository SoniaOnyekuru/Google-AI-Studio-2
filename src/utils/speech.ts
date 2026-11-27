export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeaking(): void {
  if (!isSpeechSupported()) {
    return;
  }
  window.speechSynthesis.cancel();
}

export function speakFrench(
  text: string,
  rate: 1 | 0.75 = 1,
  onStart?: () => void,
  onEnd?: () => void,
  onError?: () => void,
): void {
  if (!isSpeechSupported()) {
    onError?.();
    return;
  }

  try {
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'fr-FR';
    utterance.rate = rate;
    utterance.pitch = 1;

    const voices = window.speechSynthesis.getVoices();
    const frenchVoice =
      voices.find((v) => v.lang.toLowerCase() === 'fr-fr') ||
      voices.find((v) => v.lang.toLowerCase().startsWith('fr'));

    if (frenchVoice) {
      utterance.voice = frenchVoice;
    }

    utterance.onstart = () => {
      onStart?.();
    };
    utterance.onend = () => {
      onEnd?.();
    };
    utterance.onerror = () => {
      onEnd?.();
      onError?.();
    };

    window.speechSynthesis.speak(utterance);
  } catch {
    onEnd?.();
    onError?.();
  }
}

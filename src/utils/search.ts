import { PhraseItem, SituationCategory } from '../types/french';

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function searchPhrases(
  phrases: PhraseItem[],
  situations: SituationCategory[],
  rawQuery: string,
): PhraseItem[] {
  const normalizedQuery = normalizeText(rawQuery);
  if (!normalizedQuery) {
    return phrases;
  }

  const queryTerms = normalizedQuery.split(/\s+/).filter(Boolean);
  const situationTitleById = Object.fromEntries(
    situations.map((s) => [s.id, normalizeText(s.title)]),
  );

  const scored: { phrase: PhraseItem; score: number }[] = [];

  for (const phrase of phrases) {
    const englishNorm = normalizeText(phrase.english);
    const frenchNorm = normalizeText(phrase.french);
    const pronNorm = normalizeText(phrase.pronunciation);
    const noteNorm = phrase.note ? normalizeText(phrase.note) : '';
    const patternNorm = normalizeText(phrase.patternTag);
    const keywordsNorm = (phrase.keywords ?? []).map(normalizeText).join(' ');
    const categoryNorm = situationTitleById[phrase.situationId] ?? '';

    const combined = [
      englishNorm,
      frenchNorm,
      pronNorm,
      noteNorm,
      patternNorm,
      keywordsNorm,
      categoryNorm,
    ].join(' ');

    const matchesAllTerms = queryTerms.every((term) => combined.includes(term));
    if (!matchesAllTerms) {
      continue;
    }

    let score = 1;
    if (englishNorm === normalizedQuery || frenchNorm === normalizedQuery) {
      score += 10;
    } else if (englishNorm.includes(normalizedQuery)) {
      score += 6;
    } else if (keywordsNorm.includes(normalizedQuery)) {
      score += 4;
    } else if (frenchNorm.includes(normalizedQuery)) {
      score += 3;
    }

    scored.push({ phrase, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((entry) => entry.phrase);
}

export const SUGGESTED_SEARCH_KEYWORDS = [
  'coffee',
  'menu',
  'croissant',
  'ticket',
  'train',
  'card',
  'hello',
  'thank you',
];

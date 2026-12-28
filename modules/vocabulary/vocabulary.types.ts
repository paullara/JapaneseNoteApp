export type VocabularyCreateData = {
  kanji: string;
  kana: string;
  romaji: string;
  meaning: string;
  partOfSpeech: string;
  jlptLevel?: string | null;
  notes?: string | null;
  isFavorite?: boolean;
};

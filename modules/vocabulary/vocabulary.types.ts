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

export type VocabularyUpdateData = Partial<VocabularyCreateData>;

export type VocabularyFilters = {
  page?: number;
  pageSize?: number;
  search?: string;
  jlptLevel?: string;
  isFavorite?: boolean;
};

export type VocabularyRepositoryFilters = {
  partOfSpeech?: string;
  search?: string;
  jlptLevel?: string;
  isFavorite?: boolean;
  skip?: number;
  take?: number;
};

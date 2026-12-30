export type SentenceCreateData = {
  japanese: string;
  kana: string;
  romaji: string;
  translation: string;
  notes?: string;
  isFavorite?: boolean;
};

export type SentenceUpdateData = Partial<SentenceCreateData>;

export type SentenceFilters = {
  page?: number;
  pageSize?: number;
  search?: string;
  isFavorite?: boolean;
};

export type SentenceRepositoryFilters = {
  search?: string;
  isFavorite?: boolean;
  skip?: number;
  take?: number;
};

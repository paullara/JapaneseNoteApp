export type GrammarCreateData = {
  pattern: string;
  meaning: string;
  explanation: string;
  formation?: string | null;
  jlptLevel?: string | null;
  notes?: string | null;
  isFavorite?: boolean;
};

export type GrammarUpdateData = Partial<GrammarCreateData>;

export type GrammarFilters = {
  page?: number;
  pageSize?: number;
  search?: string;
  jlptLevel?: string;
  isFavorite?: boolean;
};

export type GrammarRepositoryFilters = {
  search?: string;
  jlptLevel?: string;
  isFavorite?: boolean;
  skip?: number;
  take?: number;
};

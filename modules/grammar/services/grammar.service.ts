import { grammarRepository } from "@/modules/grammar/data/grammar.repository";

import type {
  GrammarCreateData,
  GrammarUpdateData,
  GrammarFilters,
} from "@/modules/grammar/grammar.types";

function normalizeOptionalText(
  value: string | null | undefined,
): string | null | undefined {
  if (value === undefined || value === null) {
    return value;
  }
  return value.trim() || null;
}

function prepareCreateData(data: GrammarCreateData): GrammarCreateData {
  return {
    ...data,
    pattern: data.pattern.trim(),
    meaning: data.meaning.trim(),
    explanation: data.explanation.trim(),
    formation: normalizeOptionalText(data.formation),
    jlptLevel: normalizeOptionalText(data.formation),
    notes: normalizeOptionalText(data.notes),
  };
}

function prepareUpdateData(data: GrammarUpdateData): GrammarUpdateData {
  const prepared: GrammarUpdateData = {};

  if (data.pattern !== undefined) {
    prepared.pattern = data.pattern.trim();
  }

  if (data.meaning !== undefined) {
    prepared.meaning = data.meaning.trim();
  }

  if (data.explanation !== undefined) {
    prepared.explanation = data.explanation.trim();
  }

  if (data.formation !== undefined) {
    prepared.formation = normalizeOptionalText(data.formation);
  }

  if (data.jlptLevel !== undefined) {
    prepared.jlptLevel = normalizeOptionalText(data.jlptLevel);
  }

  if (data.notes !== undefined) {
    prepared.notes = normalizeOptionalText(data.notes);
  }

  if (data.isFavorite !== undefined) {
    prepared.isFavorite = data.isFavorite;
  }

  return prepared;
}

export const grammarService = {
  async getAll(userId: string, options: GrammarFilters = {}) {
    const page = Math.max(1, options.page ?? 1);
    const pageSize = Math.min(100, Math.max(1, options.pageSize ?? 10));

    const { page: _page, pageSize: _pageSize, ...filters } = options;

    const skip = (page - 1) * pageSize;

    const [grammar, total] = await Promise.all([
      grammarRepository.findAll(userId, {
        ...filters,
        skip,
        take: pageSize,
      }),
      grammarRepository.count(userId, filters),
    ]);

    return {
      grammar,
      pagination: {
        page,
        pageSize,
        total,
        totalPages: Math.ceil(total / pageSize),
      },
    };
  },

  async getById(userId: string, id: string) {
    return grammarRepository.findById(userId, id);
  },

  async create(userId: string, data: GrammarCreateData) {
    const prepareData = prepareCreateData(data);

    return grammarRepository.create(userId, prepareData);
  },

  async update(userId: string, id: string, data: GrammarUpdateData) {
    const prepareData = prepareUpdateData(data);

    return grammarRepository.update(userId, id, prepareData);
  },

  async delete(userId: string, id: string) {
    return grammarRepository.delete(userId, id);
  },

  async setFavorite(userId: string, id: string, isFavorite: boolean) {
    return grammarRepository.setFavorite(userId, id, isFavorite);
  },
};

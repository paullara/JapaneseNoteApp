import { sentenceRepository } from "@/modules/sentences/data/sentences.repository";
import type {
  SentenceCreateData,
  SentenceUpdateData,
  SentenceFilters,
} from "@/modules/sentences/sentence.types";

function normalizeOptionalText(
  value: string | null | undefined,
): string | null | undefined {
  if (value === undefined || value === null) {
    return value;
  }

  return value.trim() || null;
}

function prepareCreateData(data: SentenceCreateData): SentenceCreateData {
  return {
    ...data,
    japanese: data.japanese.trim(),
    kana: data.kana.trim(),
    romaji: data.romaji.trim(),
    translation: data.translation.trim(),
    notes: normalizeOptionalText(data.notes),
  };
}

function prepareUpdateData(data: SentenceUpdateData): SentenceUpdateData {
  const prepared: SentenceUpdateData = {};

  if (data.japanese !== undefined) {
    prepared.japanese = data.japanese.trim();
  }

  if (data.kana !== undefined) {
    prepared.kana = data.kana.trim();
  }

  if (data.romaji !== undefined) {
    prepared.romaji = data.romaji.trim();
  }

  if (data.translation !== undefined) {
    prepared.translation = data.translation.trim();
  }

  if (data.notes !== undefined) {
    prepared.notes = normalizeOptionalText(data.notes);
  }

  if (data.isFavorite !== undefined) {
    prepared.isFavorite = data.isFavorite;
  }

  return prepared;
}

export const sentenceService = {
  async getAll(userId: string, options: SentenceFilters = {}) {
    const page = Math.max(1, options.page ?? 1);
    const pageSize = Math.min(100, Math.max(1, options.pageSize ?? 10));

    const { page: _page, pageSize: _pageSize, ...filters } = options;

    const skip = (page - 1) * pageSize;

    const [sentence, total] = await Promise.all([
      sentenceRepository.findAll(userId, {
        ...filters,
        skip,
        take: pageSize,
      }),
      sentenceRepository.count(userId, filters),
    ]);

    return {
      sentence,
      pagination: {
        page,
        pageSize,
        total,
        totalPages: Math.ceil(total / pageSize),
      },
    };
  },

  async getById(userId: string, id: string) {
    return sentenceRepository.findById(userId, id);
  },

  async create(userId: string, data: SentenceCreateData) {
    const prepareData = prepareCreateData(data);

    return sentenceRepository.create(userId, prepareData);
  },

  async update(userId: string, id: string, data: SentenceUpdateData) {
    const prepareData = prepareUpdateData(data);

    return sentenceRepository.update(userId, id, prepareData);
  },

  async delete(userId: string, id: string) {
    return sentenceRepository.delete(userId, id);
  },

  async setFavorite(userId: string, id: string, isFavorite: boolean) {
    return sentenceRepository.setFavorite(userId, id, isFavorite);
  },
};

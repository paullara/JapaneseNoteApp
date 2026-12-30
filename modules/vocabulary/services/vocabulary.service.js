import { vocabularyRepository } from "@/modules/vocabulary/data/vocabulary.repository";

const editableFields = [
  "kanji",
  "kana",
  "romaji",
  "meaning",
  "partOfSpeech",
  "jlptLevel",
  "notes",
  "isFavorite",
];

function normalizeOptionalText(value) {
  if (value === undefined) return undefined;
  if (value === null) return null;

  const trimmed = value.trim();

  return trimmed || null;
}

function pickEditableFields(data) {
  return Object.fromEntries(
    Object.entries(data).filter(([key]) => editableFields.includes(key)),
  );
}

function prepareVocabularyData(
  data,
  isUpdate = false,
) {
  const allowedData = pickEditableFields(data);
  const prepared = {};

  for (const [key, value] of Object.entries(allowedData)) {
    if (key === "isFavorite") {
      if (typeof value !== "boolean") {
        throw new Error("Favorite status must be a boolean");
      }

      prepared[key] = value;
      continue;
    }

    if (key === "kana" || key === "meaning") {
      if (typeof value !== "string" || !value.trim()) {
        throw new Error(`${key} is required`);
      }

      prepared[key] = value.trim();
      continue;
    }

    prepared[key] = normalizeOptionalText(value);
  }

  if (!isUpdate) {
    if (!prepared.kana) {
      throw new Error("Kana is required.");
    }

    if (!prepared.meaning) {
      throw new Error("Meaning is required.");
    }
  }

  if (isUpdate && Object.keys(prepared).length === 0) {
    throw new Error("No valid vocabulary field provided");
  }

  return prepared;
}

export const vocabularyService = {
  async getAll(userId, options = {}) {
    const page = Math.max(1, Number(options.page) || 1);
    const pageSize = Math.min(100, Math.max(1, Number(options.pageSize) || 20));

    const { page: ignorePage, pageSize: ignorePageSize, ...filters } = options;

    const skip = (page - 1) * pageSize;

    const [vocabulary, total] = await Promise.all([
      vocabularyRepository.finaAll(userId, {
        ...filters,
        skip,
        take: pageSize,
      }),
      vocabularyRepository.count(userId, filters),
    ]);

    return {
      vocabulary,
      pagination: {
        page,
        pageSize,
        total,
        totalPages: Math.ceil(total / pageSize),
      },
    };
  },

  async getById(userId, id) {
    return vocabularyRepository.findById(userId, id);
  },

  async create(userId, data) {
    const preparedData = prepareVocabularyData(data);

    return vocabularyRepository.create(userId, preparedData);
    s;
  },

  async update(userId, id, data) {
    const preparedData = prepareVocabularyData(data, true);

    return vocabularyRepository.update(userId, id, preparedData);
  },

  async delete(userId, id) {
    return vocabularyRepository.delete(userId, id);
  },

  async setFavorite(userId, id, isFavorite) {
    if (typeof isFavorite !== "boolean") {
      throw new Error("Favorite status must be a boolean");
    }

    return vocabularyRepository.setFavorite(userId, id, isFavorite);
  },
};

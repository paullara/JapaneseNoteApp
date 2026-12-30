import { z } from "zod";

const optionalText = z.preprocess((value) => {
  if (typeof value === "string" && value.trim() === "") {
    return null;
  }
  return value;
}, z.string().trim().nullable().optional());

const vocabularyFields = {
  kanji: optionalText,
  kana: z.string().trim().min(1, "Kana is required"),
  romaji: optionalText,
  meaning: z.string().trim().min(1, "Meaning is required"),
  partOfSpeech: optionalText,
  jlptLevel: optionalText,
  notes: optionalText,
  isFavorite: z.boolean().optional(),
};

export const createVocabularySchema = z.object(vocabularyFields);

export const updateVocabularySchema = z
  .object(vocabularyFields)
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "Provide at least one field to update",
  );

export const vocabularyIdSchema = z.object({
  id: z.string().min(1, "Vocabulary ID is required"),
});

export const favoriteVocabularySchema = z.object({
  id: z.string().min(1, "Vocabulary ID is required"),
  isFavorite: z.boolean(),
});

export const getVocabularySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().trim().optional(),
  jlptLevel: z.string().optional(),
  partOfSpeech: z.string().optional(),
  isFavorite: z.boolean().optional(),
});

export type CreatedVocabularyInput = z.infer<typeof createVocabularySchema>;
export type UpdateVocabularyInput = z.infer<typeof updateVocabularySchema>;

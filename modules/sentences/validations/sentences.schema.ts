import { z } from "zod";

const optionalText = z.preprocess((value) => {
  if (typeof value === "string" && value.trim() === "") {
    return null;
  }
  return value;
}, z.string().trim().nullable().optional());

const sentenceFields = {
  japanese: z.string().trim().min(1, "Japanese is required."),
  kana: z.string().trim().min(1, "Kana is required."),
  romaji: z.string().trim().min(1, "Romaji is required."),
  translation: z.string().trim().min(1, "Translation is required."),

  notes: optionalText,

  isFavorite: z.boolean().optional(),
};

export const createSentenceSchema = z.object(sentenceFields);

export const updateSentenceSchema = z
  .object(sentenceFields)
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "Provide at least one field to update",
  );

export const sentenceIdSchema = z.object({
  id: z.string().min(1, "Sentence ID is required."),
  isFavorite: z.boolean(),
});

export const favoriteSentenceSchema = z.object({
  id: z.string().min(1, "Sentence ID is required."),
  isFavorite: z.boolean(),
});

export const getSentenceSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),

  pageSize: z.coerce.number().int().min(1).max(200).default(20),

  search: z.string().trim().optional(),

  isFavorite: z.boolean().optional(),
});

export type CreateSentenceInput = z.infer<typeof createSentenceSchema>;

export type UpdateSentenceInput = z.infer<typeof updateSentenceSchema>;

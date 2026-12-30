import { z } from "zod";

const optionalText = z.preprocess((value) => {
  if (typeof value === "string" && value.trim() === "") {
    return null;
  }

  return value;
}, z.string().trim().nullable().optional());

const grammarFields = {
  pattern: z.string().trim().min(1, "Grammar pattern is required."),
  meaning: z.string().trim().min(1, "Meaning is required."),

  explanation: z.string().trim().min(1, "Explanation is required."),

  formation: optionalText,
  jlptLevel: optionalText,
  notes: optionalText,

  isFavorite: z.boolean().optional(),
};

export const createGrammarSchema = z.object(grammarFields);

export const updateGrammarSchema = z
  .object(grammarFields)
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    "Provide at least one field to update",
  );

export const grammarIdSchema = z.object({
  id: z.string().min(1, "Grammar ID is required."),
  isFavorite: z.boolean(),
});

export const favoriteGrammarSchema = z.object({
  id: z.string().min(1, "Grammar ID is required."),
  isFavorite: z.boolean(),
});

export const getGrammarSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),

  pageSize: z.coerce.number().int().min(1).max(200).default(20),

  search: z.string().trim().optional(),

  jlptLevel: z.string().optional(),

  isFavorite: z.boolean().optional(),
});

export type CreatedGrammarInput = z.infer<typeof createGrammarSchema>;

export type UpdateGrammarInput = z.infer<typeof updateGrammarSchema>;

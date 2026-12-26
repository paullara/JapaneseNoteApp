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

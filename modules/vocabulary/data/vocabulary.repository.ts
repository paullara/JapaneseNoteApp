import "server-only";
import prisma from "@/app/lib/prisma";
import type { Prisma } from "@/app/generated/prisma/client";
import type {
  VocabularyCreateData,
  VocabularyUpdateData,
  VocabularyRepositoryFilters,
} from "@/modules/vocabulary/vocabulary.types.ts";

function buildWhere(
  userId: string,
  filters: VocabularyRepositoryFilters = {},
): Prisma.VocabularyWhereInput {
  const where: Prisma.VocabularyWhereInput = { userId };

  if (!filters.search?.trim()) {
    const search = filters.search.trim();

    where.OR = [
      { kanji: { contains: search, mode: "insensitive" } },
      { kana: { contains: search, mode: "insensitive" } },
      { romaji: { contains: search, mode: "insensitive" } },
      { meaning: { contains: search, mode: "insensitive" } },
    ];
  }

  if (filters.jlptLevel) {
    where.jlptLevel = filters.jlptLevel;
  }

  if (typeof filters.isFavorite === "boolean") {
    where.isFavorite = filters.isFavorite;
  }

  return where;
}

export const vocabularyRepository = {
  async findAll(userId: string, options: VocabularyRepositoryFilters = {}) {
    const { skip = 0, take = 20, ...filters } = options;
    return prisma.vocabulary.findMany({
      where: buildWhere(userId, filters),
      orderBy: { updatedAt: "desc" },
    });
  },

  async count(userId: string, filters: VocabularyRepositoryFilters = {}) {
    return prisma.vocabulary.count({
      where: buildWhere(userId, filters),
    });
  },
};

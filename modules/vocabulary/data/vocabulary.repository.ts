import "server-only";
import prisma from "@/app/lib/prisma";
import type { Prisma } from "@/app/generated/prisma/client";

import type {
  VocabularyCreateData,
  VocabularyUpdateData,
  VocabularyRepositoryFilters,
} from "@/modules/vocabulary/vocabulary.types";

function buildWhere(
  userId: string,
  filters: VocabularyRepositoryFilters = {},
): Prisma.VocabularyWhereInput {
  const where: Prisma.VocabularyWhereInput = { userId };

  if (filters.search?.trim()) {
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

  if (filters.partOfSpeech) {
    where.partOfSpeech = filters.partOfSpeech;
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
      skip,
      take,
    });
  },

  async count(userId: string, filters: VocabularyRepositoryFilters = {}) {
    return prisma.vocabulary.count({
      where: buildWhere(userId, filters),
    });
  },

  async findById(userId: string, id: string) {
    return prisma.vocabulary.findFirst({
      where: { id, userId },
    });
  },

  async create(userId: string, data: VocabularyCreateData) {
    return prisma.vocabulary.create({
      data: {
        ...data,
        userId,
      },
    });
  },

  async update(userId: string, id: string, data: VocabularyUpdateData) {
    const result = await prisma.vocabulary.updateMany({
      where: { id, userId },
      data,
    });

    if (result.count === 0) return null;

    return this.findById(userId, id);
  },

  async delete(userId: string, id: string) {
    const result = await prisma.vocabulary.deleteMany({
      where: { id, userId },
    });

    return result.count > 0;
  },

  async setFavorite(userId: string, id: string, isFavorite: boolean) {
    const result = await prisma.vocabulary.updateMany({
      where: { id, userId },
      data: { isFavorite },
    });

    if (result.count === 0) return null;

    return this.findById(userId, id);
  },
};

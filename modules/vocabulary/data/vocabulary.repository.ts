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
  filters: {
    search?: string;
    jlptLevel?: string;
    partOfSpeech?: string;
    isFavorite?: string;
  } = {},
) {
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
  async findAll(
    userId: string,
    options: {
      skip?: number;
      take?: number;
      filters?: Parameters<typeof buildWhere>[1];
    } = {},
  ) {
    const { skip = 0, take = 20, filters } = options;

    return prisma.vocabulary.findMany({
      where: buildWhere(userId, filters),
      orderBy: { updatedAt: "desc" },
      skip,
      take,
    });
  },

  async count(userId: string, filters = {}) {
    return prisma.vocabulary.count({
      where: buildWhere(userId, filters),
    });
  },

  async findById(userId: string, id: any) {
    return prisma.vocabulary.findFirst({
      where: { id, userId },
    });
  },

  async create(userId: string, data: any) {
    return prisma.vocabulary.create({
      data: {
        ...data,
        userId,
      },
    });
  },

  async update(userId: string, id: any, data: any) {
    const existing = await this.findById(userId, id);

    if (!existing) return null;

    return prisma.vocabulary.update({
      where: { id },
      data,
    });
  },

  async delete(userId: string, id: any) {
    const result = await prisma.vocabulary.deleteMany({
      where: { id, userId },
    });

    return result.count > 0;
  },

  async setFavorite(userId: string, id: any, isFavorite: boolean) {
    const existing = await this.findById(userId, id);

    if (!existing) return null;

    return prisma.vocabulary.update({
      where: { id },
      data: { isFavorite },
    });
  },
};

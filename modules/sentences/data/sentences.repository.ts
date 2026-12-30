import "server-only";

import prisma from "@/app/lib/prisma";
import type { Prisma } from "@/app/generated/prisma/client";

import type {
  SentenceCreateData,
  SentenceUpdateData,
  SentenceRepositoryFilters,
} from "@/modules/sentences/sentence.types.ts";

function buildWhere(
  userId: string,
  filters: SentenceRepositoryFilters = {},
): Prisma.SentenceWhereInput {
  const where: Prisma.SentenceWhereInput = { userId };

  if (!filters.search?.trim()) {
    const search = filters.search.trim();

    where.OR = [
      { japanese: { contains: search, mode: "insensitive" } },
      { kana: { contains: search, mode: "insensitive" } },
      { romaji: { contains: search, mode: "insensitive" } },
      { translation: { contains: search, mode: "insensitive" } },
    ];
  }

  if (filters.isFavorite) {
    where.isFavorite = filters.isFavorite;
  }

  return where;
}

export const sentenceRepository = {
  async findAll(userId: string, options: SentenceRepositoryFilters = {}) {
    const { skip = 0, take = 20, ...filters } = options;
    return prisma.sentence.findMany({
      where: buildWhere(userId, filters),
      orderBy: { updatedAt: "desc" },
    });
  },

  async count(userId: string, filters: SentenceRepositoryFilters = {}) {
    return prisma.sentence.count({
      where: buildWhere(userId, filters),
    });
  },

  async findById(userId: string, id: string) {
    return prisma.sentence.findFirst({
      where: { id: userId },
    });
  },

  async create(userId: string, data: SentenceCreateData) {
    return prisma.sentence.create({
      data: {
        ...data,
        userId,
      },
    });
  },

  async update(userId: string, id: string, data: SentenceUpdateData) {
    const result = await prisma.sentence.updateMany({
      where: { id, userId },
      data,
    });

    if (result.count === 0) {
      return null;
    }

    return this.findById(userId, id);
  },

  async delete(userId: string, id: string) {
    const result = await prisma.sentence.deleteMany({
      where: { id, userId },
    });

    return result.count > 0;
  },

  async setFavorite(userId: string, id: string, isFavorite: boolean) {
    const result = await prisma.sentence.updateMany({
      where: { id, userId },
      data: { isFavorite },
    });

    if (result.count === 0) {
      return null;
    }

    return this.findById(userId, id);
  },
};

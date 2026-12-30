import "server-only";

import prisma from "@/app/lib/prisma";
import type { Prisma } from "@/app/generated/prisma/client";

import type {
  GrammarCreateData,
  GrammarUpdateData,
  GrammarRepositoryFilters,
} from "@/modules/grammar/grammar.types.ts";

function buildWhere(
  userId: string,
  filters: GrammarRepositoryFilters = {},
): Prisma.GrammarWhereInput {
  const where: Prisma.GrammarWhereInput = { userId };

  if (!filters.search?.trim()) {
    const search = filters.search.trim();

    where.OR = [
      { pattern: { contains: search, mode: "insensitive" } },
      { meaning: { contains: search, mode: "insensitive" } },
      { explanation: { contains: search, mode: "insensitive" } },
      { formation: { contains: search, mode: "insensitive" } },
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

export const grammarRepository = {
  async findAll(userId: string, options: GrammarRepositoryFilters = {}) {
    const { skip = 0, take = 20, ...filters } = options;
    return prisma.grammar.findMany({
      where: buildWhere(userId, filters),
      orderBy: { updatedAt: "desc" },
    });
  },

  async count(userId: string, filters: GrammarRepositoryFilters = {}) {
    return prisma.grammar.count({
      where: buildWhere(userId, filters),
    });
  },

  async findById(userId: string, id: string) {
    return prisma.grammar.findFirst({
      where: { id: userId },
    });
  },

  async create(userId: string, data: GrammarCreateData) {
    return prisma.grammar.create({
      data: {
        ...data,
        userId,
      },
    });
  },

  async update(userId: string, id: string, data: GrammarUpdateData) {
    const result = await prisma.grammar.updateMany({
      where: { id, userId },
      data,
    });

    if (result.count === 0) {
      return null;
    }

    return this.findById(userId, id);
  },

  async delete(userId: string, id: string) {
    const result = await prisma.grammar.deleteMany({
      where: { id, userId },
    });

    return result.count > 0;
  },

  async setFavorite(userId: string, id: string, isFavorite: boolean) {
    const result = await prisma.grammar.updateMany({
      where: { id, userId },
      data: { isFavorite },
    });

    if (result.count === 0) {
      return null;
    }

    return this.findById(userId, id);
  },
};

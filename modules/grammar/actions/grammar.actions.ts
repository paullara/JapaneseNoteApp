"use server";

import { auth } from "@/app/lib/auth";
import { z } from "zod";

import { grammarService } from "@/modules/grammar/services/grammar.service";

import {
  createGrammarSchema,
  updateGrammarSchema,
  grammarIdSchema,
  favoriteGrammarSchema,
  getGrammarSchema,
} from "@/modules/grammar/validations/grammar.schema";

async function getCurrentUserId(): Promise<string | null> {
  const session = await auth();

  return session?.user?.id ?? null;
}

function invalidInput(error: z.ZodError) {
  return {
    success: false as const,
    error: "Please check your submitted information",
    fieldErrors: error.flatten().fieldErrors,
  };
}

async function runAuthenticatedAction<T>(
  callback: (userId: string) => Promise<T>,
) {
  try {
    const userId = await getCurrentUserId();

    if (!userId) {
      return {
        success: false as const,
        error: "You must be logged in to perform this action.",
      };
    }
  } catch (error) {
    console.error("Grammar action error:", error);

    return {
      success: false as const,
      error: "Something went wrong. Please try again",
    };
  }
}

export async function getGrammar(filters: unknown = {}) {
  return runAuthenticatedAction(async (userId) => {
    const result = getGrammarSchema.safeParse(filters);

    if (!result.success) {
      return invalidInput(result.error);
    }

    const grammar = await grammarService.getAll(userId, result.data);

    return {
      success: true as const,
      data: grammar,
    };
  });
}

export async function getGrammarById(id: string) {
  return runAuthenticatedAction(async (userId) => {
    const result = grammarIdSchema.safeParse(id);

    if (!result.success) {
      return invalidInput(result.error);
    }

    const grammar = await grammarService.getById(userId, result.data.id);

    if (!grammar) {
      return {
        success: false as const,
        error: "Grammar not found",
      };
    }

    return {
      success: true as const,
      data: grammar,
    };
  });
}

export async function createGrammar(data: unknown) {
  return runAuthenticatedAction(async (userId) => {
    const result = createGrammarSchema.safeParse(data);

    if (!result.success) {
      return invalidInput(result.error);
    }

    const grammar = await grammarService.create(userId, result.data);

    return {
      success: true as const,
      message: "Grammar created successfully",
      data: grammar,
    };
  });
}

export async function updateGramar(id: string, data: unknown) {
  return runAuthenticatedAction(async (userId) => {
    const idResult = grammarIdSchema.safeParse({ id });

    if (!idResult.success) {
      return invalidInput(idResult.error);
    }

    const dataResult = updateGrammarSchema.safeParse(data);

    if (!dataResult.success) {
      return invalidInput(dataResult.error);
    }
  });
}

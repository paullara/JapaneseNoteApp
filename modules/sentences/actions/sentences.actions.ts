"use server";

import { auth } from "@/app/lib/auth";
import { z } from "zod";
import { sentenceService } from "@/modules/sentences/services/sentences.service";
import {
  createSentenceSchema,
  updateSentenceSchema,
  sentenceIdSchema,
  favoriteSentenceSchema,
  getSentenceSchema,
} from "@/modules/sentences/validations/sentences.schema";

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
        error: "You must logged in to perform this action.",
      };
    }
  } catch (error) {
    console.error("Grammar action error:", error);

    return {
      success: false as const,
      error: "Something went wrong. Please try again.",
    };
  }
}

export async function getSentence(filters: unknown = {}) {
  return runAuthenticatedAction(async (userId) => {
    const result = getSentenceSchema.safeParse(filters);

    if (!result.success) {
      return invalidInput(result.error);
    }

    const sentence = await sentenceService.getAll(userId, result.data);

    return {
      success: true as const,
      data: sentence,
    };
  });
}

export async function getSentenceById(id: string) {
  return runAuthenticatedAction(async (userId) => {
    const result = sentenceIdSchema.safeParse(id);

    if (!result.success) {
      return invalidInput(result.error);
    }

    const sentence = await sentenceService.getById(userId, result.data.id);

    if (!sentence) {
      return {
        success: false as const,
        error: "Sentence not found",
      };
    }

    return {
      success: true as const,
      data: sentence,
    };
  });
}

export async function createSentence(data: unknown) {
  return runAuthenticatedAction(async (userId) => {
    const result = createSentenceSchema.safeParse(data);

    if (!result.success) {
      return invalidInput(result.error);
    }

    const sentence = await sentenceService.create(userId, result.data);

    return {
      success: true as const,
      message: "Sentence created successfully.",
      data: sentence,
    };
  });
}

export async function updateSentence(id: string, data: unknown) {
  return runAuthenticatedAction(async (userId) => {
    const idResult = sentenceIdSchema.safeParse({ id });

    if (!idResult.success) {
      return invalidInput(idResult.error);
    }

    const dataResult = updateSentenceSchema.safeParse(data);

    if (!dataResult.success) {
      return invalidInput(dataResult.error);
    }

    const sentence = await sentenceService.update(
      userId,
      idResult.data.id,
      dataResult.data,
    );

    if (!sentence) {
      return {
        success: false as const,
        error: "Sentence not found.",
      };
    }

    return {
      success: true as const,
      message: "Sentence updated successfully.",
      data: sentence,
    };
  });
}

export async function deleteSentence(id: string) {
  return runAuthenticatedAction(async (userId) => {
    const result = sentenceIdSchema.safeParse({ id });

    if (!result.success) {
      return invalidInput(result.error);
    }

    const deleted = await sentenceService.delete(userId, result.data.id);

    if (!deleted) {
      return {
        success: false as const,
        error: "Sentence not found",
      };
    }

    return {
      success: true as const,
      message: "Sentence deleted successfully.",
    };
  });
}

export async function setSentenceFavorite(id: string, isFavorite: boolean) {
  return runAuthenticatedAction(async (userId) => {
    const result = favoriteSentenceSchema.safeParse({
      id,
      isFavorite,
    });

    if (!result.success) {
      return invalidInput(result.error);
    }

    const sentence = await sentenceService.setFavorite(
      userId,
      result.data.id,
      result.data.isFavorite,
    );

    if (!sentence) {
      return {
        success: false as const,
        error: "Sentence not found.",
      };
    }

    return {
      success: true as const,
      messsage: "Favorite status updated.",
      data: sentence,
    };
  });
}

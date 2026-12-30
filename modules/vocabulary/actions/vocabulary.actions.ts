"use server";

import { auth } from "@/app/lib/auth";

import { vocabularyService } from "@/modules/vocabulary/services/vocabulary.service";

import {
  createVocabularySchema,
  updateVocabularySchema,
  vocabularyIdSchema,
  favoriteVocabularySchema,
  getVocabularySchema,
} from "@/modules/vocabulary/validations/vocabulary.scheme";

async function getCurrentUserId() {
  const session = await auth();

  return session?.user?.id ?? null;
}

function invalidInput(error: any) {
  return {
    success: false,
    error: "Please check your submitted information",
    fieldErrors: error.flatten().fieldErrors,
  };
}

async function runAuthenticatedAction(callback: any) {
  try {
    const userId = await getCurrentUserId();

    if (!userId) {
      return {
        success: false,
        error: "You must logged in to perform this action",
      };
    }
    return await callback(userId);
  } catch (error) {
    console.error("Vocabulary action error", error);

    return {
      success: false,
      error: "Something went wrong. Please try again.",
    };
  }
}

export async function getVocabulary(filters = {}) {
  return runAuthenticatedAction(async (userId: string) => {
    const result = getVocabularySchema.safeParse(filters);

    if (!result.success) {
      return invalidInput(result.error);
    }

    const vocabulary = await vocabularyService.getAll(userId, result.data);

    return {
      success: true,
      data: vocabulary,
    };
  });
}

export async function getVocabularyById(id: string) {
  return runAuthenticatedAction(async (userId: string) => {
    const result = vocabularyIdSchema.safeParse({ id });

    if (!result.success) {
      return invalidInput(result.error);
    }

    const vocabulary = await vocabularyService.getById(userId, result.data.id);

    if (!vocabulary) {
      return {
        success: false,
        error: "Vocabulary not found",
      };
    }

    return {
      success: true,
      data: vocabulary,
    };
  });
}

export async function createVocabulary(data: unknown) {
  return runAuthenticatedAction(async (userId: string) => {
    const result = createVocabularySchema.safeParse(data);

    if (!result.success) {
      return invalidInput(result.error);
    }

    const vocabulary = await vocabularyService.create(userId, result.data);

    return {
      success: true,
      message: "Vocabulary created successfully.",
      data: vocabulary,
    };
  });
}

export async function updateVocabulary(id: string, data: unknown) {
  return runAuthenticatedAction(async (userId: string) => {
    const idResult = vocabularyIdSchema.safeParse({ id });

    if (!idResult.success) {
      return invalidInput(idResult.error);
    }

    const dataResult = updateVocabularySchema.safeParse(data);

    if (!dataResult.success) {
      return invalidInput(dataResult.error);
    }

    const vocabulary = await vocabularyService.update(
      userId,
      idResult.data.id,
      dataResult.data,
    );

    if (!vocabulary) {
      return {
        success: false,
        error: "Vocabulary not found.",
      };
    }

    return {
      success: true,
      message: "Vocabulary updated successfully.",
      data: vocabulary,
    };
  });
}

export async function deleteVocabulary(id: string) {
  return runAuthenticatedAction(async (userId: string) => {
    const result = vocabularyIdSchema.safeParse({ id });

    if (!result.success) {
      return invalidInput(result.error);
    }

    const deleted = await vocabularyService.delete(userId, result.data.id);

    if (!deleted) {
      return {
        success: false,
        error: "Vocabulary not found.",
      };
    }

    return {
      success: true,
      message: "Vocabulary deleted successfully",
    };
  });
}

export async function setVocabularyFavorite(id: string, isFavorite: boolean) {
  return runAuthenticatedAction(async (userId: string) => {
    const result = favoriteVocabularySchema.safeParse({
      id,
      isFavorite,
    });

    if (!result.success) {
      return invalidInput(result.error);
    }

    const vocabulary = await vocabularyService.setFavorite(
      userId,
      result.data.id,
      result.data.isFavorite,
    );

    if (!vocabulary) {
      return {
        success: false,
        error: "Vocabulary not found.",
      };
    }

    return {
      success: true,
      message: "Favorite status updated.",
      data: vocabulary,
    };
  });
}

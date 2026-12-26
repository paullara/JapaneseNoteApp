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

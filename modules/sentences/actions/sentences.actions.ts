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

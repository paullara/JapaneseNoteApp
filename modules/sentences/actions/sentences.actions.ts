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

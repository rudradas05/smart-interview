import { z } from "zod";
import { uuidSchema } from "./common";

export const createSessionSchema = z.object({
  category: z.enum(["frontend", "backend", "hr", "dsa"]),
  difficulty: z.enum(["easy", "medium", "hard"]),
  totalQuestions: z.number().int().min(3).max(15),
  timeLimitSec: z.number().int().min(300).max(3600),
});

export const submitAnswerSchema = z.object({
  sessionId: uuidSchema,
  questionId: uuidSchema, // or sessionQuestionId later—your choice
  answerText: z.string().trim().min(10).max(5000),
  durationSec: z.number().int().min(0).max(3600),
});

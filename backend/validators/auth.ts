import { z } from "zod";
import { emailSchema, passwordSchema } from "./common";

export const signupSchema = z.object({
  name: z.string().trim().min(2).max(50),
  email: emailSchema,
  password: passwordSchema,
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Password is required"),
});

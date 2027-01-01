import { PassThrough } from "stream";
import { z } from "zod";

const email = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email({ message: "Invalid email address!" }));

export const registerSchema = z.object({
  email,
  password: z
    .string()
    .min(8, { message: "Must be at least 8 characters" })
    .max(72, { message: "Must be at most 72 characters" })
    .regex(/[A-Z]/, { error: "Must contain a capital letter" })
    .regex(/[a-z]/, { error: "Must contain a small letter" })
    .regex(/[0-9]/, { error: "Must contain a number" })
    .regex(/[^A-Za-z0-9\s]/, { error: "Must contain a symbol" }),
});

export const loginSchema = z.object({
  email,
  password: z.string().min(8).max(72),
});

export type RegisterInput = z.infer<typeof registerSchema>;

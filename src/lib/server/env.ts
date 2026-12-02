import "server-only";

import { z } from "zod";

// An empty value in .env (SMTP_USER=) means "not set".
const optional = z
  .string()
  .optional()
  .transform((value) => (value === "" ? undefined : value));

const schema = z.object({
  DATABASE_URL: z.string().min(1),
  BETTER_AUTH_SECRET: z.string().min(32, "must be at least 32 characters"),
  BETTER_AUTH_URL: z.url(),
  SMTP_HOST: z.string().min(1),
  SMTP_PORT: z.coerce.number().int().positive(),
  SMTP_USER: optional,
  SMTP_PASSWORD: optional,
  EMAIL_FROM: z.string().min(1),
});

function readEnv() {
  const parsed = schema.safeParse(process.env);
  if (parsed.success) return parsed.data;

  // Report variable names only, never their values.
  const problems = parsed.error.issues
    .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
    .join("; ");
  throw new Error(`Invalid environment: ${problems}. See .env.example.`);
}

/** The only place that reads process.env. Fails at startup if anything is missing. */
export const env = readEnv();

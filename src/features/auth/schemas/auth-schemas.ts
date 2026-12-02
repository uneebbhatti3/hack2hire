import { z } from "zod";

// Shared by the forms (client-side checks) and, later, any Route Handler that
// accepts the same input. The server (Better Auth) validates again.

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email("Enter a valid email address."));

export const passwordSchema = z
  .string()
  .min(8, "Use at least 8 characters.")
  .max(128, "Use 128 characters or fewer.");

export const loginSchema = z.object({
  email: emailSchema,
  // Do not enforce the length rule on login: only the server decides.
  password: z.string().min(1, "Enter your password."),
});

export const signupSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Enter your full name.")
      .max(80, "Use 80 characters or fewer."),
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: z.string().min(1, "Confirm your password."),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "The passwords do not match.",
    path: ["confirmPassword"],
  });

/** The emailed code is always exactly six digits. */
export const OTP_LENGTH = 6;

export const verifyCodeSchema = z
  .string()
  .regex(new RegExp(`^\\d{${OTP_LENGTH}}$`), "Enter the 6-digit code.");

export type LoginValues = z.infer<typeof loginSchema>;
export type SignupValues = z.infer<typeof signupSchema>;

import { authClient } from "@/lib/auth-client";

// Plain async functions around Better Auth's client. The TanStack Query hooks
// in ./hooks wrap these. Each one throws an AuthError when Better Auth reports
// a problem, which is what useMutation needs to enter its error state.

type RawAuthError = { message?: string; code?: string; status: number };

export class AuthError extends Error {
  readonly code: string | undefined;
  readonly status: number;

  constructor(raw: RawAuthError) {
    super(raw.message ?? "Authentication request failed");
    this.name = "AuthError";
    this.code = raw.code;
    this.status = raw.status;
  }
}

export async function signUp(input: {
  name: string;
  email: string;
  password: string;
}) {
  const { data, error } = await authClient.signUp.email(input);
  if (error) throw new AuthError(error);
  return data;
}

export async function signIn(input: { email: string; password: string }) {
  const { data, error } = await authClient.signIn.email(input);
  if (error) throw new AuthError(error);
  return data;
}

export async function verifyEmail(input: { email: string; otp: string }) {
  const { data, error } = await authClient.emailOtp.verifyEmail(input);
  if (error) throw new AuthError(error);
  return data;
}

export async function resendVerificationCode(input: { email: string }) {
  const { data, error } = await authClient.emailOtp.sendVerificationOtp({
    email: input.email,
    type: "email-verification",
  });
  if (error) throw new AuthError(error);
  return data;
}

/**
 * Turns any error into a short message that is safe to show. Server messages
 * are never shown directly, and nothing here reveals whether an email has an
 * account (account enumeration).
 */
export function friendlyAuthMessage(error: unknown): string {
  if (error instanceof AuthError) {
    if (error.status === 429) {
      return "Too many attempts. Wait a minute and try again.";
    }
    switch (error.code) {
      case "INVALID_EMAIL_OR_PASSWORD":
        return "Incorrect email or password.";
      case "INVALID_OTP":
        return "That code is not correct. Check it and try again.";
      case "OTP_EXPIRED":
        return "That code has expired. Request a new one.";
      case "TOO_MANY_ATTEMPTS":
        return "Too many wrong attempts. Request a new code.";
    }
  }
  return "Something went wrong. Please try again.";
}

/** True when Better Auth refused a sign-in only because the email is unverified. */
export function isEmailNotVerified(error: unknown): boolean {
  return error instanceof AuthError && error.code === "EMAIL_NOT_VERIFIED";
}

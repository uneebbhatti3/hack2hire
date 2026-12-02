import "server-only";

import { env } from "./env";
import { sendEmail } from "./email";
import { VerificationCodeEmail } from "./emails/verification-code-email";
import { WelcomeEmail } from "./emails/welcome-email";

// Thin wrappers that pair each auth event with its template and subject.
// src/lib/auth.ts calls these; it does not know about React Email.

export function sendVerificationCodeEmail(input: {
  to: string;
  code: string;
  expiresInMinutes: number;
}) {
  return sendEmail({
    to: input.to,
    subject: "Your Hack2Hire verification code",
    react: (
      <VerificationCodeEmail
        code={input.code}
        expiresInMinutes={input.expiresInMinutes}
      />
    ),
  });
}

export function sendWelcomeEmail(input: { to: string; name: string }) {
  return sendEmail({
    to: input.to,
    subject: "Welcome to Hack2Hire",
    react: (
      <WelcomeEmail
        name={input.name.trim().split(/\s+/)[0] || input.name}
        appUrl={env.BETTER_AUTH_URL}
      />
    ),
  });
}

import "server-only";

import type { ReactElement } from "react";

import { render } from "@react-email/render";
import nodemailer from "nodemailer";

import { env } from "./env";
import { logger } from "./logger";

// All email goes through this file (docs/INTEGRATIONS.md). Provider settings
// come from env, so switching from Mailpit to a real provider needs no code
// change. Timeouts keep a slow mail server from hanging a request.
const transport = nodemailer.createTransport({
  host: env.SMTP_HOST,
  port: env.SMTP_PORT,
  secure: env.SMTP_PORT === 465,
  auth:
    env.SMTP_USER && env.SMTP_PASSWORD
      ? { user: env.SMTP_USER, pass: env.SMTP_PASSWORD }
      : undefined,
  connectionTimeout: 15_000,
  greetingTimeout: 15_000,
  socketTimeout: 30_000,
});

type SendEmailInput = {
  to: string;
  subject: string;
  /** A React Email template element. */
  react: ReactElement;
};

/**
 * Renders a React Email template and sends it as HTML with a plain-text
 * fallback. Never throws: a failed email must not break the action that
 * triggered it. Returns whether it was sent.
 *
 * The log line holds only the subject: never the recipient, the code or any
 * link inside the message.
 */
export async function sendEmail({
  to,
  subject,
  react,
}: SendEmailInput): Promise<boolean> {
  try {
    const [html, text] = await Promise.all([
      render(react),
      render(react, { plainText: true }),
    ]);
    await transport.sendMail({ from: env.EMAIL_FROM, to, subject, html, text });
    return true;
  } catch (error) {
    logger.error("email_send_failed", {
      subject,
      reason: error instanceof Error ? error.name : "unknown",
      // Nodemailer's short codes (EDNS, EAUTH, ETIMEDOUT): no address or secret.
      code:
        error instanceof Error && "code" in error
          ? String(error.code)
          : undefined,
    });
    return false;
  }
}

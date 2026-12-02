import "server-only";

import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { emailOTP } from "better-auth/plugins";

import {
  sendVerificationCodeEmail,
  sendWelcomeEmail,
} from "./server/auth-emails";
import { prisma } from "./server/db";
import { env } from "./server/env";

/** How long a verification code works, in seconds. The email shows this too. */
const OTP_EXPIRES_IN_SECONDS = 300;

export const auth = betterAuth({
  appName: "Hack2Hire",
  baseURL: env.BETTER_AUTH_URL,
  secret: env.BETTER_AUTH_SECRET,
  trustedOrigins: [env.BETTER_AUTH_URL],
  database: prismaAdapter(prisma, { provider: "postgresql" }),

  // The email-OTP plugin ships more endpoints than we use. Anything that
  // could sign someone in or change their account with only a code would
  // bypass the password, so those endpoints do not exist here. Only
  // /email-otp/send-verification-otp and /email-otp/verify-email stay.
  disabledPaths: [
    "/sign-in/email-otp",
    "/email-otp/check-verification-otp",
    "/email-otp/request-password-reset",
    "/forget-password/email-otp",
    "/email-otp/reset-password",
    "/email-otp/request-email-change",
    "/email-otp/change-email",
  ],

  hooks: {
    // The send endpoint takes a "type". Refuse everything except email
    // verification before a code is created, not just before it is emailed.
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/email-otp/send-verification-otp") return;
      const body = ctx.body as { type?: unknown } | undefined;
      if (body?.type !== "email-verification") {
        throw new APIError("BAD_REQUEST", {
          message: "This kind of code is not available.",
        });
      }
    }),
  },

  emailAndPassword: {
    enabled: true,
    // Nobody can sign in until they have entered the code from their email.
    requireEmailVerification: true,
    revokeSessionsOnPasswordReset: true,
  },

  emailVerification: {
    // Both send the 6-digit code (see overrideDefaultEmailVerification below).
    sendOnSignUp: true,
    sendOnSignIn: true,
    // A correct code proves the email is theirs, so it also signs them in.
    autoSignInAfterVerification: true,
    // Runs once, right after the code is accepted.
    afterEmailVerification: async (user) => {
      // Not awaited: sendEmail never throws and a slow mail server must not
      // delay the response. On a serverless host, wrap this in waitUntil.
      void sendWelcomeEmail({ to: user.email, name: user.name });
    },
  },

  user: {
    additionalFields: {
      // Set by an organizer or the seed script, never by the client.
      platformRole: {
        type: "string",
        required: false,
        defaultValue: "USER",
        input: false,
      },
    },
  },

  rateLimit: {
    enabled: true,
    storage: "database",
    window: 60,
    max: 100,
    customRules: {
      "/sign-in/email": { window: 60, max: 10 },
      "/sign-up/email": { window: 60, max: 10 },
      "/email-otp/verify-email": { window: 60, max: 10 },
    },
  },

  plugins: [
    emailOTP({
      otpLength: 6,
      expiresIn: OTP_EXPIRES_IN_SECONDS,
      allowedAttempts: 3,
      // Store only a hash of the code, so a database leak exposes no codes.
      storeOTP: "hashed",
      // Use the 6-digit code instead of Better Auth's default link.
      overrideDefaultEmailVerification: true,
      // Passwordless sign-in codes would bypass the password. Turn them off.
      disableSignUp: true,
      sendVerificationOTP: async ({ email, otp, type }) => {
        if (type !== "email-verification") {
          throw new APIError("BAD_REQUEST", {
            message: "This kind of code is not available.",
          });
        }
        // Not awaited, so response time does not reveal whether the email
        // exists. sendEmail never throws and never logs the code.
        void sendVerificationCodeEmail({
          to: email,
          code: otp,
          expiresInMinutes: OTP_EXPIRES_IN_SECONDS / 60,
        });
      },
    }),
    // Must be the last plugin.
    nextCookies(),
  ],
});

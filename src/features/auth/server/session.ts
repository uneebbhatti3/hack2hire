import "server-only";

import { headers } from "next/headers";

import { auth } from "@/lib/auth";

/**
 * The current session, or null for a visitor who is not signed in. Reads the
 * session cookie and checks it against the database. A cookie alone proves
 * nothing, so always use this (never just "is there a cookie") before showing
 * anything private.
 */
export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}

import "server-only";

import { PrismaPg } from "@prisma/adapter-pg";

// The client is generated into ./generated/prisma (see prisma/schema.prisma).
import { PrismaClient } from "../../../generated/prisma/client";

import { env } from "./env";

// One client per process. In development, hot reloads would otherwise open a
// new connection pool on every edit.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter: new PrismaPg({ connectionString: env.DATABASE_URL }),
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

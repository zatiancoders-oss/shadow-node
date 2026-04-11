import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { createClient } from "@libsql/client";

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

function createPrismaClient() {
  const url = process.env.DATABASE_URL;
  const authToken = process.env.TURSO_AUTH_TOKEN;

  if (!url) {
    // Return a dummy proxy during build if URL is missing
    console.warn("DATABASE_URL is missing. Prisma will only work at runtime if it is provided.");
    return new Proxy({} as PrismaClient, {
      get() {
        throw new Error("PrismaClient was accessed but DATABASE_URL is missing.");
      }
    });
  }

  const libsql = createClient({ url, authToken });
  const adapter = new PrismaLibSql(libsql as any);
  return new PrismaClient({ adapter });
}

export const prisma = global.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  global.prisma = prisma;
}

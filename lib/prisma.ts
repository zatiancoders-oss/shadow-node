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

  if (!url || url.trim() === "" || url === "undefined") {
    console.error("DATABASE_URL is missing or invalid in environment.");
    return new Proxy({} as PrismaClient, {
      get() {
        throw new Error(`PrismaClient: DATABASE_URL is ${url === "undefined" ? "the string 'undefined'" : "missing/empty"}. Please check Vercel environment variables.`);
      }
    });
  }

  try {
    const libsql = createClient({ url: url.trim(), authToken: authToken?.trim() });
    const adapter = new PrismaLibSql(libsql as any);
    return new PrismaClient({ adapter });
  } catch (error: any) {
    console.error("Failed to initialize LibSQL client:", error);
    throw new Error(`LibSQL Initialization Error: ${error.message}`);
  }
}

export const prisma = global.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  global.prisma = prisma;
}

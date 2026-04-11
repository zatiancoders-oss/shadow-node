import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { createClient } from "@libsql/client";

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

function getPrismaClient(): PrismaClient {
  const rawUrl = process.env.DATABASE_URL;
  const rawToken = process.env.TURSO_AUTH_TOKEN;

  // Extremely strict check for the URL
  const isValidUrl = rawUrl && 
                     typeof rawUrl === "string" && 
                     rawUrl.trim() !== "" && 
                     rawUrl !== "undefined" && 
                     rawUrl.startsWith("libsql://");

  if (!isValidUrl) {
    return new Proxy({} as PrismaClient, {
      get(target, prop) {
        if (prop === "then" || prop === "constructor") return undefined;
        throw new Error(`CRITICAL: DATABASE_URL is invalid or missing in Vercel. Current value: ${rawUrl}. Please check Project Settings -> Environment Variables.`);
      }
    });
  }

  const url = rawUrl.trim();
  const authToken = rawToken?.trim();

  if (process.env.NODE_ENV === "production") {
    const libsql = createClient({ url, authToken });
    const adapter = new PrismaLibSql(libsql as any);
    return new PrismaClient({ adapter });
  }

  if (!global.prisma) {
    const libsql = createClient({ url, authToken });
    const adapter = new PrismaLibSql(libsql as any);
    global.prisma = new PrismaClient({ adapter });
  }
  return global.prisma;
}

export const prisma = getPrismaClient();

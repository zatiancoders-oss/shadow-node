import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { createClient } from "@libsql/client";

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

function getPrismaClient(): PrismaClient {
  const url = process.env.DATABASE_URL;
  const authToken = process.env.TURSO_AUTH_TOKEN;

  if (!url || url.trim() === "" || url === "undefined") {
    // If we're on the server, we need the URL. Return the proxy.
    return new Proxy({} as PrismaClient, {
      get(target, prop) {
        if (prop === "then" || prop === "constructor") return undefined;
        throw new Error(`PrismaClient: DATABASE_URL is missing in environment. Please check Vercel settings.`);
      }
    });
  }

  // Use global client for development to prevent hot-reload leaks
  if (process.env.NODE_ENV === "production") {
    const libsql = createClient({ url: url.trim(), authToken: authToken?.trim() });
    const adapter = new PrismaLibSql(libsql as any);
    return new PrismaClient({ adapter });
  }

  if (!global.prisma) {
    const libsql = createClient({ url: url.trim(), authToken: authToken?.trim() });
    const adapter = new PrismaLibSql(libsql as any);
    global.prisma = new PrismaClient({ adapter });
  }
  return global.prisma;
}

export const prisma = getPrismaClient();

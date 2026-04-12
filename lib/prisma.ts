import { PrismaClient } from "@prisma/client";

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

// Build-safe Prisma initialization
const prisma = global.prisma || new PrismaClient({
  // @ts-ignore
  datasources: {
    db: {
      url: process.env.DATABASE_URL || "postgresql://dummy:dummy@localhost:5432/dummy"
    }
  }
});

if (process.env.NODE_ENV !== "production") global.prisma = prisma;

export { prisma };

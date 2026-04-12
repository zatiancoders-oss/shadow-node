import { PrismaClient } from "@prisma/client";

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

// Build-safe Prisma initialization - Prisma v7 uses datasourceUrl
const prisma = global.prisma || new PrismaClient({
  datasourceUrl: process.env.DATABASE_URL || "postgresql://dummy:dummy@localhost:5432/dummy"
});

if (process.env.NODE_ENV !== "production") global.prisma = prisma;

export { prisma };

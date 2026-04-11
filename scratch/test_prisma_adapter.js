
const { PrismaClient } = require("@prisma/client");
const { PrismaLibSql } = require("@prisma/adapter-libsql");
const { createClient } = require("@libsql/client");
require('dotenv').config();

const url = process.env.DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;

async function main() {
  console.log("Connecting to:", url);
  const libsql = createClient({ url, authToken });
  const adapter = new PrismaLibSql(libsql);
  const prisma = new PrismaClient({ adapter });

  try {
    const userCount = await prisma.user.count();
    console.log("Connect successful. User count:", userCount);
    const users = await prisma.user.findMany({ take: 5 });
    console.log("Recent users:", users.map(u => u.username));
  } catch (err) {
    console.error("Prisma failed:", err.message);
    if (err.stack) console.error(err.stack);
  } finally {
    await prisma.$disconnect();
  }
}

main();

const { PrismaClient } = require("@prisma/client");
const { PrismaBetterSqlite3 } = require("@prisma/adapter-better-sqlite3");

const url = "file:./dev.db";
const adapter = new PrismaBetterSqlite3({ url });
const prisma = new PrismaClient({ adapter });

async function main() {
  const code = "VISHNOUS";
  const coins = 800;

  try {
    const newCode = await prisma.code.upsert({
      where: { code: code },
      update: {
        coins: coins,
        maxUses: 1000, 
      },
      create: {
        code: code,
        coins: coins,
        maxUses: 1000,
      },
    });
    console.log(`SUCCESS: Code ${newCode.code} created with ${newCode.coins} coins!`);
  } catch (error) {
    console.error("Error creating code:", error);
  } finally {
    await prisma.$disconnect();
  }
}

main();

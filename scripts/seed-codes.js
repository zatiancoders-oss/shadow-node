const { PrismaClient } = require('@prisma/client');
const { PrismaBetterSqlite3 } = require('@prisma/adapter-better-sqlite3');
const Database = require('better-sqlite3');

const url = 'file:./dev.db';
const adapter = new PrismaBetterSqlite3({ url });
const prisma = new PrismaClient({ adapter });

async function main() {
  const codes = [
    {
      code: "FREE-COINS",
      coins: 500,
      maxUses: 100,
    },
    {
      code: "SHADOW-START",
      coins: 1000,
      memory: 2048, // 2GB
      cpu: 100, // 100%
      disk: 10240, // 10GB
      maxUses: 50,
    },
    {
      code: "TEST-CODE",
      coins: 100,
      maxUses: 1000,
    }
  ];

  console.log('Seeding codes...');

  for (const c of codes) {
    await prisma.code.upsert({
      where: { code: c.code },
      update: c,
      create: c,
    });
  }

  console.log('Done!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

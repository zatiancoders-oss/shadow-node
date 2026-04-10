const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  try {
    const userCount = await prisma.user.count();
    console.log("Prisma is working. User count:", userCount);
  } catch (err) {
    console.error("Prisma test failed:", err.message);
  } finally {
    await prisma.$disconnect();
  }
}

main();

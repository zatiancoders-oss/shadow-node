const { PrismaClient } = require("@prisma/client");
const { PrismaBetterSqlite3 } = require("@prisma/adapter-better-sqlite3");
const bcrypt = require("bcryptjs");

const url = "file:./dev.db";
const adapter = new PrismaBetterSqlite3({ url });
const prisma = new PrismaClient({ adapter });

async function main() {
  try {
    const password = "password123";
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Try to find or link a dummy Pterodactyl ID for the admin
    let pteroId = 1; 
    
    await prisma.user.upsert({
      where: { email: "admin@shadownode.com" },
      update: {
        cpu_limit: 1000,
        memory_limit: 16384,
        disk_limit: 102400,
        databases_limit: 10,
        backups_limit: 10,
        allocations_limit: 5,
        role: "ADMIN",
        pterodactyl_id: pteroId, // Ensure it's linked
      },
      create: {
        email: "admin@shadownode.com",
        username: "admin",
        password: hashedPassword,
        name: "Shadow Admin",
        cpu_limit: 1000,
        memory_limit: 16384,
        disk_limit: 102400,
        databases_limit: 10,
        backups_limit: 10,
        allocations_limit: 5,
        role: "ADMIN",
        pterodactyl_id: pteroId, // Set initial ID
      },
    });
    console.log("SUCCESS: Admin account updated and linked to Pterodactyl!");
  } catch (error) {
    console.error("Critical Error:", error);
  } finally {
    await prisma.$disconnect();
  }
}

main();

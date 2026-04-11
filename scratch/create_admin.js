
const { PrismaClient } = require("@prisma/client");
const { PrismaLibSql } = require("@prisma/adapter-libsql");
const { createClient } = require("@libsql/client");
const bcrypt = require("bcryptjs");
require("dotenv").config({ path: ".env" });

async function createAdmin() {
  const url = "libsql://shadow-node-zatiancoders-oss.aws-ap-south-1.turso.io";
  const authToken = "eyJhY2NvdW50X2lkIjoiY2NjYzk4ZDMtZWU2Zi00ZThkLWE1NGQtNTdmMGUxOTFjOTU2IiwiYmFzZV91cmwiOiJodHRwczovL2FwaS50dXJzby5pbyIsIm9yZyI6InphdGlhbmNvZGVycy1vcyIsInRva2VuIjoiaU9ZREdyU29fbmRSczZ0S0FkQkdLSnhlLTJ4UmZtcnlndEhtWGRHdzR1ayJ9";

  const libsql = createClient({ url, authToken });
  const adapter = new PrismaLibSql(libsql);
  const prisma = new PrismaClient({ adapter });

  const email = "admin@shadownode.fun";
  const password = "admin123";
  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    const admin = await prisma.user.upsert({
      where: { email },
      update: {
        role: "ADMIN",
        password: hashedPassword,
        coins: 999999,
        memory_limit: 102400,
        cpu_limit: 10000,
      },
      create: {
        email,
        username: "admin",
        password: hashedPassword,
        role: "ADMIN",
        coins: 999999,
        memory_limit: 102400,
        cpu_limit: 10000,
        disk_limit: 1024000,
      },
    });
    console.log("Admin account created/updated successfully:", admin.email);
  } catch (error) {
    console.error("Error creating admin:", error);
  } finally {
    await prisma.$disconnect();
  }
}

createAdmin();

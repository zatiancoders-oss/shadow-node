// Migration script to create all tables in Turso
const { createClient } = require("@libsql/client");
require("dotenv").config();

const db = createClient({
  url: process.env.DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

const migrations = [
  `CREATE TABLE IF NOT EXISTS "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL UNIQUE,
    "username" TEXT NOT NULL UNIQUE,
    "password" TEXT NOT NULL,
    "name" TEXT,
    "pterodactyl_id" INTEGER UNIQUE,
    "cpu_limit" INTEGER NOT NULL DEFAULT 0,
    "memory_limit" INTEGER NOT NULL DEFAULT 0,
    "disk_limit" INTEGER NOT NULL DEFAULT 0,
    "databases_limit" INTEGER NOT NULL DEFAULT 0,
    "backups_limit" INTEGER NOT NULL DEFAULT 0,
    "allocations_limit" INTEGER NOT NULL DEFAULT 0,
    "coins" INTEGER NOT NULL DEFAULT 0,
    "role" TEXT NOT NULL DEFAULT 'USER',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE IF NOT EXISTS "Server" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "panelId" INTEGER NOT NULL UNIQUE,
    "identifier" TEXT NOT NULL UNIQUE,
    "cpu" INTEGER NOT NULL DEFAULT 100,
    "memory" INTEGER NOT NULL DEFAULT 2048,
    "disk" INTEGER NOT NULL DEFAULT 10240,
    "databases" INTEGER NOT NULL DEFAULT 0,
    "backups" INTEGER NOT NULL DEFAULT 0,
    "allocations" INTEGER NOT NULL DEFAULT 1,
    "plan" TEXT NOT NULL,
    "ipAddress" TEXT,
    "status" TEXT NOT NULL DEFAULT 'installing',
    "userId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY ("userId") REFERENCES "User"("id")
  )`,

  `CREATE TABLE IF NOT EXISTS "Payment" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "transactionId" TEXT NOT NULL UNIQUE,
    "amount" REAL NOT NULL,
    "plan" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "userId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY ("userId") REFERENCES "User"("id")
  )`,

  `CREATE TABLE IF NOT EXISTS "Code" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "code" TEXT NOT NULL UNIQUE,
    "coins" INTEGER NOT NULL DEFAULT 0,
    "cpu" INTEGER NOT NULL DEFAULT 0,
    "memory" INTEGER NOT NULL DEFAULT 0,
    "disk" INTEGER NOT NULL DEFAULT 0,
    "maxUses" INTEGER NOT NULL DEFAULT 1,
    "usedCount" INTEGER NOT NULL DEFAULT 0,
    "expiresAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE IF NOT EXISTS "UserCode" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "codeId" TEXT NOT NULL,
    UNIQUE("userId", "codeId"),
    FOREIGN KEY ("userId") REFERENCES "User"("id"),
    FOREIGN KEY ("codeId") REFERENCES "Code"("id")
  )`,
];

async function migrate() {
  console.log("Connecting to Turso...");
  try {
    for (const sql of migrations) {
      const tableName = sql.match(/CREATE TABLE IF NOT EXISTS "(\w+)"/)?.[1];
      await db.execute(sql);
      console.log(`✅ Table "${tableName}" ready.`);
    }
    console.log("\n🎉 All tables created successfully in Turso!");
  } catch (err) {
    console.error("❌ Migration failed:", err);
  } finally {
    db.close();
  }
}

migrate();

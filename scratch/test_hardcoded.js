
const { PrismaClient } = require("@prisma/client");
const { PrismaLibSql } = require("@prisma/adapter-libsql");
const { createClient } = require("@libsql/client");

const url = "libsql://shadow-node-zatiancoders-oss.aws-ap-south-1.turso.io";
const authToken = "eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9.eyJhIjoicnciLCJpYXQiOjE3NzU4MjkzOTEsImlkIjoiMDE5ZDc3YWMtNTYwMS03NTQ5LTg0YTItYWJjNGM2MzlmZWU3IiwicmlkIjoi0BI2NDJkMzQtOGNkOC00NjY5LWI4ODMtMmQ1M2NjNjJjNTdhIn0.VYAe9xQOI5QnKovSHonvDeELMZ3d_OvGD7Ty_10tmbyhyGF_kQqqSLIT7eVthESYgKNZXe8JmwUe_mxyJM5vCQ";

async function main() {
  console.log("Hardcoded test...");
  try {
    const libsql = createClient({ url, authToken });
    const adapter = new PrismaLibSql(libsql);
    const prisma = new PrismaClient({ adapter });

    const count = await prisma.user.count();
    console.log("Count:", count);
  } catch (err) {
    console.error("Error:", err.message);
  }
}

main();

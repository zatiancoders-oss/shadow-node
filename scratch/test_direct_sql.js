
const { createClient } = require("@libsql/client");
require('dotenv').config();

const url = process.env.DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;

async function main() {
  const client = createClient({ url: url, authToken: authToken });
  try {
    const rs = await client.execute("SELECT * FROM User LIMIT 5");
    console.log("Users in DB:", rs.rows.map(r => r.username));
  } catch (err) {
    console.error("Query failed:", err.message);
  }
}

main();

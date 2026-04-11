
const { createClient } = require("@libsql/client");
const bcrypt = require("bcryptjs");

async function createAdmin() {
  const url = "libsql://shadow-node-zatiancoders-oss.aws-ap-south-1.turso.io";
  const authToken = "eyJhY2NvdW50X2lkIjoiY2NjYzk4ZDMtZWU2Zi00ZThkLWE1NGQtNTdmMGUxOTFjOTU2IiwiYmFzZV91cmwiOiJodHRwczovL2FwaS50dXJzby5pbyIsIm9yZyI6InphdGlhbmNvZGVycy1vcyIsInRva2VuIjoiaU9ZREdyU29fbmRSczZ0S0FkQkdLSnhlLTJ4UmZtcnlndEhtWGRHdzR1ayJ9";

  const client = createClient({ url, authToken });

  const email = "admin@shadownode.fun";
  const username = "admin";
  const password = "admin123";
  const role = "ADMIN";
  const hashedPassword = await bcrypt.hash(password, 10);
  const id = "admin-user-" + Date.now();

  try {
    // Just force insert/replace
    await client.execute({
      sql: "INSERT OR REPLACE INTO User (id, email, username, password, role, coins, updatedAt) VALUES (?, ?, ?, ?, ?, ?, ?)",
      args: [id, email, username, hashedPassword, role, 1000000, Date.now()]
    });
    console.log("Admin provisioned successfully!");
  } catch (error) {
    console.error("Error:", error);
  }
}

createAdmin();

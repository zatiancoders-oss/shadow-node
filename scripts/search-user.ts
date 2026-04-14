import * as dotenv from "dotenv";
dotenv.config({ path: ".env" });
import { db } from "../lib/firebase";

async function main() {
  console.log("Searching for partial match 'zatian'...");
  const snap = await db.collection("users").get();
  snap.forEach(doc => {
    const email = doc.data().email;
    if (email && email.toLowerCase().includes("zatian")) {
      console.log(`Match found: ${email} (ID: ${doc.id})`);
    }
  });
}

main().catch(console.error);

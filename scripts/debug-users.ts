import * as dotenv from "dotenv";
dotenv.config({ path: ".env" });
import { db } from "../lib/firebase";

async function main() {
  console.log("Listing some users...");
  const snap = await db.collection("users").limit(10).get();
  if (snap.empty) {
    console.log("No users found in collection 'users'");
  }
  snap.forEach(doc => {
    console.log(`- ${doc.data().email}`);
  });
}

main().catch(console.error);

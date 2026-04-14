import * as dotenv from "dotenv";
dotenv.config({ path: ".env" });

import { db } from "../lib/firebase";
import bcrypt from "bcryptjs";

async function testLogin(email: string, passwordAttempt: string) {
  console.log(`Testing login for: ${email}`);
  const snap = await db.collection("users").where("email", "==", email.toLowerCase()).get();
  
  if (snap.empty) {
    console.error("User not found in DB.");
    return;
  }
  
  const user = snap.docs[0].data();
  console.log(`User found. Hashed password in DB: ${user.password}`);
  
  const match = await bcrypt.compare(passwordAttempt, user.password);
  console.log(`Password match result: ${match}`);
}

// Replace with an email you want to check
testLogin("zatiancoders@gmail.com", "Password123!");

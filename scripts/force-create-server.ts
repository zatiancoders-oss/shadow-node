import * as dotenv from "dotenv";
dotenv.config({ path: ".env" });

import { db } from "../lib/firebase";
import { createPterodactylUser, createPterodactylServer } from "../lib/pterodactyl";
import { FieldValue } from "firebase-admin/firestore";
import bcrypt from "bcryptjs";

async function main() {
  const email = "zatiancoders@gmail.com";
  const username = "zatiancoders";
  const password = "Password123!";
  
  console.log(`Checking if user exists: ${email}`);
  
  const userSnap = await db.collection("users").where("email", "==", email).limit(1).get();
  
  let userId;
  let pteroId;

  if (userSnap.empty) {
    console.log("User not found in Firebase. Creating...");
    
    // Create in Pterodactyl first to get ID
    const pteroUser = await createPterodactylUser(email, username, password);
    pteroId = pteroUser.id;
    
    // Create in Firebase
    const userRef = db.collection("users").doc();
    userId = userRef.id;
    const hashedPassword = await bcrypt.hash(password, 10);
    
    await userRef.set({
      id: userId,
      email,
      username,
      password: hashedPassword,
      name: username,
      pterodactyl_id: pteroId,
      cpu_limit: 1000,
      memory_limit: 32768, // Give high limits to accommodate the requested server
      disk_limit: 327680,
      databases_limit: 5,
      backups_limit: 5,
      allocations_limit: 5,
      coins: 0,
      role: "USER",
      createdAt: FieldValue.serverTimestamp(),
    });
    console.log(`User created. Firebase ID: ${userId}, Ptero ID: ${pteroId}`);
  } else {
    const userDoc = userSnap.docs[0];
    userId = userDoc.id;
    pteroId = userDoc.data().pterodactyl_id;
    console.log(`User exists. Firebase ID: ${userId}, Ptero ID: ${pteroId}`);
  }

  // Create Server
  const memory = 22 * 1024; // 22528 MB
  const cpu = 400;
  const disk = 220 * 1024; // 225280 MB
  const backups = 4;
  const allocations = 1;

  console.log("Creating Pterodactyl server...");
  try {
    const pteroServer = await createPterodactylServer({
      name: "Custom-Server-22GB",
      user_id: pteroId,
      egg_id: 3, // Paper
      nest_id: 1,
      location_id: 2,
      limits: { memory, swap: 0, disk, io: 500, cpu },
      feature_limits: { databases: 1, backups, allocations },
    } as any);

    const serverRef = db.collection("servers").doc();
    await serverRef.set({
      id: serverRef.id,
      name: pteroServer.attributes.name,
      panelId: pteroServer.attributes.id,
      identifier: pteroServer.attributes.identifier,
      plan: "custom",
      status: "running",
      userId,
      cpu,
      memory,
      disk,
      databases: 1,
      backups,
      allocations,
      createdAt: FieldValue.serverTimestamp(),
    });

    console.log("SUCCESS: Server created and recorded!");
    console.log(`Server ID: ${serverRef.id}`);
  } catch (err: any) {
    console.error("FAILED to create server:", err.message);
  }
}

main().catch(console.error);

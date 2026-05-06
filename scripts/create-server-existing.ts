import * as dotenv from "dotenv";
dotenv.config({ path: ".env" });

import { db } from "../lib/firebase";
import { getPterodactylUserByEmail, createPterodactylServer } from "../lib/pterodactyl";
import { FieldValue } from "firebase-admin/firestore";
import bcrypt from "bcryptjs";

async function main() {
  const email = "zatiancoders@gmail.com";
  const password = "Password123!";
  
  console.log(`Searching for Pterodactyl user by email: ${email}`);
  
  const pteroAttributes = await getPterodactylUserByEmail(email);
  if (!pteroAttributes) {
    console.error("User not found on Pterodactyl Panel.");
    return;
  }
  
  const pteroId = pteroAttributes.id;
  console.log(`Found on Pterodactyl! ID: ${pteroId}, Username: ${pteroAttributes.username}`);

  // Find or create in Firebase
  const userSnap = await db.collection("users").where("email", "==", email).limit(1).get();
  let userId;

  if (userSnap.empty) {
    console.log("Creating user in Firebase...");
    const userRef = db.collection("users").doc();
    userId = userRef.id;
    const hashedPassword = await bcrypt.hash(password, 10);
    
    await userRef.set({
      id: userId,
      email,
      username: pteroAttributes.username,
      password: hashedPassword,
      name: pteroAttributes.username,
      pterodactyl_id: pteroId,
      cpu_limit: 1000,
      memory_limit: 32768,
      disk_limit: 327680,
      databases_limit: 5,
      backups_limit: 5,
      allocations_limit: 5,
      coins: 0,
      role: "USER",
      createdAt: FieldValue.serverTimestamp(),
    });
  } else {
    userId = userSnap.docs[0].id;
  }

  // Create Server
  const memory = 22 * 1024;
  const cpu = 400;
  const disk = 220000;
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
      environment: {
        SERVER_JARFILE: "server.jar",
        MINECRAFT_VERSION: "latest",
        BUILD_NUMBER: "latest"
      }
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
  } catch (err: any) {
    console.error("FAILED during server creation:", err.message);
  }
}

main().catch(console.error);

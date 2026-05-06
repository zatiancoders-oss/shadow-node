import * as dotenv from "dotenv";
dotenv.config({ path: ".env" });
import { db } from "../lib/firebase";
import { createPterodactylServer, getPterodactylUserByEmail } from "../lib/pterodactyl";
import { FieldValue } from "firebase-admin/firestore";


async function main() {
  const email = "zatiancoders@gmail.com";
  console.log(`Searching for user: ${email}`);
  
  const userSnap = await db.collection("users").where("email", "==", email).limit(1).get();
  if (userSnap.empty) {
    console.error("User not found in Firebase.");
    return;
  }
  
  const userDoc = userSnap.docs[0];
  const userData = userDoc.data();
  const userId = userDoc.id;
  const pteroId = userData.pterodactyl_id;
  
  if (!pteroId) {
    console.error("User has no linked Pterodactyl ID.");
    return;
  }
  
  console.log(`Found user ID: ${userId}, Ptero ID: ${pteroId}`);
  
  // Specs
  const ramGb = 22;
  const memory = ramGb * 1024;
  const cpu = 400;
  const disk = memory * 10; // 220GB
  const backups = 4;
  const allocations = 1;

  console.log(`Creating server with specs: ${memory}MB RAM, ${cpu}% CPU, ${disk}MB Disk...`);

  try {
    const pteroServer = await createPterodactylServer({
      name: "Custom-Server-22GB",
      user_id: pteroId,
      egg_id: 3, // Paper (common default)
      nest_id: 1,
      location_id: 2,
      limits: { memory, swap: 0, disk, io: 500, cpu },
      feature_limits: { databases: 1, backups: backups, allocations: allocations },
    } as any);

    console.log("Pterodactyl server created successfully!");

    const serverRef = db.collection("servers").doc();
    await serverRef.set({
      id: serverRef.id,
      name: "Custom-Server-22GB",
      panelId: pteroServer.attributes.id,
      identifier: pteroServer.attributes.identifier,
      plan: "custom",
      status: "running",
      userId: userId,
      cpu,
      memory,
      disk,
      databases: 1,
      backups: backups,
      allocations: allocations,
      createdAt: FieldValue.serverTimestamp(),
    });

    console.log(`Firebase record created: ${serverRef.id}`);
  } catch (err: any) {
    console.error("Error creating server:", err.message);
  }
}

main().catch(console.error);

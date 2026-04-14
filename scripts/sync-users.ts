import * as dotenv from "dotenv";
dotenv.config({ path: ".env" });

import { db } from "../lib/firebase";
import fetch from "node-fetch";

const PTERO_URL = process.env.PTERODACTYL_URL?.replace(/\/$/, "");
const PTERO_API_KEY = process.env.PTERODACTYL_API_KEY;

async function getPterodactylUserByEmailLocal(email: string) {
  const response = await fetch(`${PTERO_URL}/api/application/users?filter[email]=${email}`, {
    headers: {
      "Authorization": `Bearer ${PTERO_API_KEY}`,
      "Accept": "Application/vnd.pterodactyl.v1+json",
    },
  });
  if (!response.ok) return null;
  const data = await response.json();
  return data.data?.[0]?.attributes || null;
}

async function createPterodactylUserLocal(email: string, username: string, password?: string) {
  const bodyData: any = {
    email,
    username,
    first_name: username,
    last_name: "Customer",
  };
  if (password) {
    bodyData.password = password;
  }
  const response = await fetch(`${PTERO_URL}/api/application/users`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${PTERO_API_KEY}`,
      "Content-Type": "application/json",
      "Accept": "Application/vnd.pterodactyl.v1+json",
    },
    body: JSON.stringify(bodyData),
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const detail = errorData.errors?.[0]?.detail || response.statusText;
    throw new Error(`Pterodactyl Create Error: ${detail}`);
  }
  const data = await response.json();
  return data.attributes;
}

async function updatePterodactylUserPassword(userId: number, email: string, username: string, password?: string) {
  const bodyData: any = {
    email,
    username,
    first_name: username,
    last_name: "Customer",
  };
  if (password) {
    bodyData.password = password;
  }
  const response = await fetch(`${PTERO_URL}/api/application/users/${userId}`, {
    method: "PATCH",
    headers: {
      "Authorization": `Bearer ${PTERO_API_KEY}`,
      "Content-Type": "application/json",
      "Accept": "Application/vnd.pterodactyl.v1+json",
    },
    body: JSON.stringify(bodyData),
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const detail = errorData.errors?.[0]?.detail || response.statusText;
    throw new Error(`Pterodactyl Update Error: ${detail}`);
  }
  return true;
}

async function main() {
  console.log("Starting Firebase -> Pterodactyl sync...");
  
  const usersSnap = await db.collection("users").get();
  console.log(`Found ${usersSnap.size} users in Firebase.`);
  
  const bcrypt = require("bcryptjs");

  for (const doc of usersSnap.docs) {
    const user = doc.data();
    if (!user.email || !user.username) continue;
    
    console.log(`Processing: ${user.email}`);

    try {
      let pteroUser = await getPterodactylUserByEmailLocal(user.email);
      let newPassword = "Password123!"; // Give them a predictable temp password or a static one if doing bulk
      
      if (!pteroUser) {
        console.log(`- Not found on Ptero. Creating user...`);
        pteroUser = await createPterodactylUserLocal(user.email, user.username.replace(/[^a-zA-Z0-9_]/g, ''), newPassword);
        
        // Update Firestore with the new ID
        await db.collection("users").doc(doc.id).update({
          pterodactyl_id: pteroUser.id,
        });
        console.log(`- Created and linked Ptero ID: ${pteroUser.id}`);
      } else {
        console.log(`- Exists on Ptero (ID: ${pteroUser.id}). Patching password to ensure they can login...`);
        await updatePterodactylUserPassword(pteroUser.id, pteroUser.email, pteroUser.username, newPassword);
        
        // Ensure Firestore is linked properly
        if (user.pterodactyl_id !== pteroUser.id) {
            await db.collection("users").doc(doc.id).update({
              pterodactyl_id: pteroUser.id,
            });
        }
        console.log(`- User updated successfully.`);
      }
    } catch (err: any) {
      console.error(`- Error processing ${user.email}:`, err.message);
    }
  }
  
  console.log("Sync complete!");
}

main().catch(console.error);

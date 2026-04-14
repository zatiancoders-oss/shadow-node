import * as dotenv from "dotenv";
dotenv.config({ path: ".env" });

import { getPterodactylUserByEmail } from "../lib/pterodactyl";

const PTERO_URL = process.env.PTERODACTYL_URL?.replace(/\/$/, "");
const PTERO_API_KEY = process.env.PTERODACTYL_API_KEY;

async function main() {
  const email = "zatiancoders@gmail.com";
  const newPassword = "NewPassword123!";
  
  console.log(`Setting manual password for: ${email}`);
  
  const user = await getPterodactylUserByEmail(email);
  if (!user) {
    console.error("User not found.");
    return;
  }
  
  const response = await fetch(`${PTERO_URL}/api/application/users/${user.id}`, {
    method: "PATCH",
    headers: {
      "Authorization": `Bearer ${PTERO_API_KEY}`,
      "Content-Type": "application/json",
      "Accept": "Application/vnd.pterodactyl.v1+json",
    },
    body: JSON.stringify({
      email: user.email,
      username: user.username,
      first_name: user.first_name,
      last_name: user.last_name,
      password: newPassword
    }),
  });
  
  if (response.ok) {
    console.log(`SUCCESS! Password for ${email} set to: ${newPassword}`);
    console.log(`Try logging in with Username: ${user.username} or Email: ${user.email}`);
  } else {
    const err = await response.json();
    console.error("FAILED to set password:", JSON.stringify(err, null, 2));
  }
}

main().catch(console.error);

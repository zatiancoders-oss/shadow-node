
import fetch from 'node-fetch';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const PTERO_URL = process.env.PTERODACTYL_URL?.replace(/\/$/, "");
const PTERO_API_KEY = process.env.PTERODACTYL_API_KEY;

async function testConnection() {
  console.log(`Testing connection to: ${PTERO_URL}`);
  console.log(`Using API Key: ${PTERO_API_KEY?.substring(0, 10)}...`);

  if (!PTERO_URL || !PTERO_API_KEY) {
    console.error("Missing environment variables.");
    return;
  }

  try {
    const response = await fetch(`${PTERO_URL}/api/application/users`, {
      headers: {
        "Authorization": `Bearer ${PTERO_API_KEY}`,
        "Accept": "Application/vnd.pterodactyl.v1+json",
      },
    });

    if (response.ok) {
      console.log("Successfully connected to Pterodactyl API!");
      const data = await response.json();
      console.log(`Found ${data.meta.pagination.total} users.`);
    } else {
      console.error(`Failed to connect. Status: ${response.status}`);
      const errorText = await response.text();
      console.error("Error details:", errorText);
    }
  } catch (error) {
    console.error("An error occurred during the test:", error);
  }
}

testConnection();

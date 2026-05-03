import fs from "fs";
import path from "path";

// Simple .env parser
function loadEnv() {
  const envPath = path.resolve(process.cwd(), ".env");
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, "utf-8");
    envContent.split("\n").forEach((line) => {
      const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
      if (match) {
        const key = match[1];
        let value = match[2] || "";
        if (value.startsWith('"') && value.endsWith('"')) {
          value = value.substring(1, value.length - 1);
        }
        process.env[key] = value;
      }
    });
  }
}

loadEnv();

const url = process.env.PTERODACTYL_URL;
const key = process.env.PTERODACTYL_API_KEY;

async function test() {
  try {
    console.log(`Testing connection to ${url}...`);
    const response = await fetch(`${url}/api/application/users`, {
      headers: {
        Authorization: `Bearer ${key}`,
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      const err = await response.text();
      throw new Error(`Status ${response.status}: ${err}`);
    }

    const data = await response.json() as any;
    console.log("Success! Users found:", data.meta.pagination.total);
  } catch (error: any) {
    console.error("Failed to connect to Pterodactyl:", error.message);
  }
}

test();

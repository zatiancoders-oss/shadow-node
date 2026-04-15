const dotenv = require('dotenv');
const fetch = require('node-fetch');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const PTERO_URL = process.env.PTERODACTYL_URL;
const PTERO_KEY = process.env.PTERODACTYL_API_KEY;

async function checkLocations() {
  if (!PTERO_URL || !PTERO_KEY) {
    console.error("Missing credentials in .env");
    return;
  }

  try {
    const response = await fetch(`${PTERO_URL}/api/application/locations`, {
      headers: {
        'Authorization': `Bearer ${PTERO_KEY}`,
        'Accept': 'application/json',
      }
    });

    if (!response.ok) {
        const text = await response.text();
        console.error(`Error: ${response.status} - ${text}`);
        return;
    }

    const data = await response.json();
    console.log("--- Pterodactyl Locations ---");
    data.data.forEach(loc => {
      console.log(`ID: ${loc.attributes.id} | Short: ${loc.attributes.short} | Long: ${loc.attributes.long}`);
    });
  } catch (error) {
    console.error("Fetch failed:", error.message);
  }
}

checkLocations();

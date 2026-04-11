
const fs = require('fs');
const env = fs.readFileSync('.env', 'utf8');

function getEnvVar(name) {
  const match = env.match(new RegExp(`${name}="(.*)"`));
  return match ? match[1] : null;
}

const PTERO_URL = getEnvVar('PTERODACTYL_URL');
const PTERO_API_KEY = getEnvVar('PTERODACTYL_API_KEY');

async function testCreateUser() {
  const email = `test_${Date.now()}@example.com`;
  const username = `testuser_${Date.now()}`;
  
  console.log(`Testing user creation for: ${username} (${email})`);
  
  try {
    const response = await fetch(`${PTERO_URL}/api/application/users`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${PTERO_API_KEY}`,
        "Content-Type": "application/json",
        "Accept": "Application/vnd.pterodactyl.v1+json",
      },
      body: JSON.stringify({
        email,
        username,
        first_name: username,
        last_name: "Test",
      }),
    });

    console.log(`Status: ${response.status}`);
    const data = await response.json();
    if (!response.ok) {
      console.error("Failed:", JSON.stringify(data, null, 2));
    } else {
      console.log("Success! Attributes:", JSON.stringify(data.attributes, null, 2));
    }
  } catch (error) {
    console.error("Error:", error.message);
  }
}

testCreateUser();

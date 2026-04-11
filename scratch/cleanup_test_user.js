
const fs = require('fs');
const env = fs.readFileSync('.env', 'utf8');

function getEnvVar(name) {
  const match = env.match(new RegExp(`${name}="?([^"\\n]*)"?`));
  return match ? match[1] : null;
}

const PTERO_URL = getEnvVar('PTERODACTYL_URL');
const PTERO_API_KEY = getEnvVar('PTERODACTYL_API_KEY');

async function cleanup() {
  const email = 'test_1775914941818@example.com';
  console.log(`Cleaning up test user: ${email}`);
  
  const response = await fetch(`${PTERO_URL}/api/application/users?filter[email]=${email}`, {
    headers: {
      "Authorization": `Bearer ${PTERO_API_KEY}`,
      "Accept": "Application/vnd.pterodactyl.v1+json",
    },
  });
  
  const data = await response.json();
  if (data.data && data.data.length > 0) {
    const id = data.data[0].attributes.id;
    await fetch(`${PTERO_URL}/api/application/users/${id}`, {
      method: 'DELETE',
      headers: {
        "Authorization": `Bearer ${PTERO_API_KEY}`,
        "Accept": "Application/vnd.pterodactyl.v1+json",
      },
    });
    console.log(`Successfully deleted test user ID: ${id}`);
  } else {
    console.log("No test user found to delete.");
  }
}

cleanup();

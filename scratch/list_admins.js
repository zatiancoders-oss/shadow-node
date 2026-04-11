
const fs = require('fs');
const env = fs.readFileSync('.env', 'utf8');

function getEnvVar(name) {
  const match = env.match(new RegExp(`${name}="?([^"\\n]*)"?`));
  return match ? match[1] : null;
}

const PTERO_URL = getEnvVar('PTERODACTYL_URL');
const PTERO_API_KEY = getEnvVar('PTERODACTYL_API_KEY');

async function listAdmins() {
  console.log(`Fetching users from: ${PTERO_URL}`);
  
  // Pterodactyl pagination might be needed if there are many users, 
  // but usually let's check the first 50
  const response = await fetch(`${PTERO_URL}/api/application/users`, {
    headers: {
      "Authorization": `Bearer ${PTERO_API_KEY}`,
      "Accept": "Application/vnd.pterodactyl.v1+json",
    },
  });
  
  const data = await response.json();
  if (data.data) {
    const admins = data.data.filter(u => u.attributes.root_admin === true);
    console.log(`\nFound ${admins.length} Root Admin(s):`);
    admins.forEach(u => {
      console.log(`- Username: ${u.attributes.username}`);
      console.log(`  Email:    ${u.attributes.email}`);
      console.log(`  ID:       ${u.attributes.id}`);
      console.log('  -------------------');
    });
  } else {
    console.log("Error fetching users:", data);
  }
}

listAdmins();

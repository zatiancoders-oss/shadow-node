
const fs = require('fs');
const env = fs.readFileSync('.env', 'utf8');

function getEnvVar(name) {
  const match = env.match(new RegExp(`${name}="(.*)"`));
  return match ? match[1] : null;
}

const PTERO_URL = getEnvVar('PTERODACTYL_URL');
const PTERO_API_KEY = getEnvVar('PTERODACTYL_API_KEY');

async function testConnection() {
  console.log(`Testing connection to: ${PTERO_URL}`);
  
  const endpoints = [
    { name: "Users", url: `${PTERO_URL}/api/application/users` },
    { name: "Servers", url: `${PTERO_URL}/api/application/servers` },
    { name: "Nodes", url: `${PTERO_URL}/api/application/nodes` },
    { name: "Nests", url: `${PTERO_URL}/api/application/nests` },
    { name: "Locations", url: `${PTERO_URL}/api/application/locations` }
  ];

  for (const endpoint of endpoints) {
    console.log(`\nTesting ${endpoint.name}...`);
    try {
      const response = await fetch(endpoint.url, { 
        headers: { 
          "Authorization": `Bearer ${PTERO_API_KEY}`, 
          "Accept": "Application/vnd.pterodactyl.v1+json" 
        } 
      });
      console.log(`Status: ${response.status}`);
      if (!response.ok) {
        const errorText = await response.text();
        console.error(`Failed. Details: ${errorText}`);
      } else {
        const data = await response.json();
        console.log(`Success! Total items: ${data.meta.pagination.total}`);
      }
    } catch (error) {
      console.error(`An error occurred: ${error.message}`);
    }
  }
}

testConnection();

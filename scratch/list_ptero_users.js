const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const PTERO_URL = process.env.PTERODACTYL_URL;
const PTERO_API_KEY = process.env.PTERODACTYL_API_KEY;

async function listUsers() {
  console.log(`Listing 10 recent users on ${PTERO_URL}`);

  try {
    const response = await fetch(`${PTERO_URL}/api/application/users?sort=-id&per_page=10`, {
      headers: {
        'Authorization': `Bearer ${PTERO_API_KEY}`,
        'Accept': 'Application/vnd.pterodactyl.v1+json',
      },
    });

    if (!response.ok) {
        const err = await response.text();
        console.error('API Error:', response.status, err);
        return;
    }

    const data = await response.json();

    console.log('Recent Users:');
    data.data.forEach(u => {
      console.log(`- ID: ${u.attributes.id}, Username: ${u.attributes.username}, Email: ${u.attributes.email}, Created: ${u.attributes.created_at}`);
    });
  } catch (error) {
    console.error('Error:', error.message);
  }
}

listUsers();

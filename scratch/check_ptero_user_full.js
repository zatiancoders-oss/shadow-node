const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const PTERO_URL = process.env.PTERODACTYL_URL;
const PTERO_API_KEY = process.env.PTERODACTYL_API_KEY;

async function checkUserFull() {
  const id = 4;
  console.log(`Checking user ID ${id} on ${PTERO_URL}`);

  try {
    const response = await fetch(`${PTERO_URL}/api/application/users/${id}`, {
      headers: {
        'Authorization': `Bearer ${PTERO_API_KEY}`,
        'Accept': 'Application/vnd.pterodactyl.v1+json',
      },
    });

    const data = await response.json();
    console.log(JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Error:', error.message);
  }
}

checkUserFull();

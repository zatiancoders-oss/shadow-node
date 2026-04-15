const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const PTERO_URL = process.env.PTERODACTYL_URL;
const PTERO_API_KEY = process.env.PTERODACTYL_API_KEY;

async function testUpdatePassword() {
  const id = 4;
  const newPass = 'ShadowNode123!';
  console.log(`Setting password for user ID ${id} to: ${newPass}`);

  try {
    // 1. Get current info
    const getRes = await fetch(`${PTERO_URL}/api/application/users/${id}`, {
      headers: {
        'Authorization': `Bearer ${PTERO_API_KEY}`,
        'Accept': 'Application/vnd.pterodactyl.v1+json',
      },
    });
    const userData = (await getRes.json()).attributes;

    // 2. Patch with new password
    const patchRes = await fetch(`${PTERO_URL}/api/application/users/${id}`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${PTERO_API_KEY}`,
        'Content-Type': 'application/json',
        'Accept': 'Application/vnd.pterodactyl.v1+json',
      },
      body: JSON.stringify({
        email: userData.email,
        username: userData.username,
        first_name: userData.first_name,
        last_name: userData.last_name,
        password: newPass
      }),
    });

    if (patchRes.ok) {
      console.log('SUCCESS: Password updated!');
      const updatedData = await patchRes.json();
      console.log('New updated_at:', updatedData.attributes.updated_at);
    } else {
      const err = await patchRes.text();
      console.error('FAILED:', patchRes.status, err);
    }
  } catch (error) {
    console.error('Error:', error.message);
  }
}

testUpdatePassword();

const dotenv = require('dotenv');
const { initializeApp, cert } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const serviceAccount = {
  projectId: process.env.FIREBASE_PROJECT_ID,
  clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
  privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
};

try {
    initializeApp({ credential: cert(serviceAccount) });
} catch (e) {}

const db = getFirestore();

async function cleanUsers() {
  console.log('Fetching all users from Firestore...');
  const usersSnapshot = await db.collection('users').get();
  const serversSnapshot = await db.collection('servers').get();

  const usersToDelete = [];
  let adminFound = false;

  usersSnapshot.forEach(doc => {
    const data = doc.data();
    if (data.role === 'ADMIN' || data.email === 'admin@shadownode.com') {
      console.log(`Keeping admin user: ${data.email}`);
      adminFound = true;
    } else {
      usersToDelete.push({ id: doc.id, email: data.email, ptero_id: data.pterodactyl_id });
    }
  });

  if (usersToDelete.length === 0) {
    console.log('No non-admin users to delete.');
    return;
  }

  console.log(`Deleting ${usersToDelete.length} users and their associated data...`);

  for (const user of usersToDelete) {
    console.log(`Deleting user: ${user.email} (ID: ${user.id})`);
    
    // 1. Delete associated servers in Firestore
    const userServers = await db.collection('servers').where('userId', '==', user.id).get();
    for (const serverDoc of userServers.docs) {
       console.log(`- Deleting server record: ${serverDoc.id}`);
       await serverDoc.ref.delete();
    }

    // 2. Delete user record in Firestore
    await db.collection('users').doc(user.id).delete();
  }

  console.log('Cleanup complete.');
}

cleanUsers();

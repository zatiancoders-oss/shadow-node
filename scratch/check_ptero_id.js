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

async function checkUser() {
  const email = 'zatiancoders@gmail.com';
  const snapshot = await db.collection('users').where('email', '==', email).limit(1).get();
  if (snapshot.empty) {
    console.log('No user found.');
    return;
  }
  const user = snapshot.docs[0].data();
  console.log(`Firestore user email: ${user.email}`);
  console.log(`Firestore says Pterodactyl ID is: ${user.pterodactyl_id}`);
}

checkUser();

import { initializeApp, getApps, cert, App } from "firebase-admin/app";
import { getFirestore, Firestore } from "firebase-admin/firestore";

let app: App;
let db: Firestore;

if (typeof window === "undefined") {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  let privateKey = process.env.FIREBASE_PRIVATE_KEY;

  if (projectId && clientEmail && privateKey) {
    try {
      // Super aggressive cleaning
      // 1. Remove literal \n and actual newlines
      // 2. Remove any surrounding quotes
      // 3. Re-insert proper newlines
      privateKey = privateKey
        .trim()
        .replace(/^"|"$/g, '') // Remove surrounding quotes
        .replace(/\\n/g, '\n'); // Handle literal \n
      
      // Ensure it starts and ends correctly
      if (!privateKey.includes("-----BEGIN PRIVATE KEY-----")) {
        privateKey = `-----BEGIN PRIVATE KEY-----\n${privateKey}`;
      }
      if (!privateKey.includes("-----END PRIVATE KEY-----")) {
        privateKey = `${privateKey}\n-----END PRIVATE KEY-----`;
      }

      console.log("Firebase Key length:", privateKey.length);
      console.log("Firebase Key starts with:", privateKey.substring(0, 30));

      app = getApps().length === 0 
        ? initializeApp({
            credential: cert({
              projectId,
              clientEmail,
              privateKey,
            }),
          }) 
        : getApps()[0];
      db = getFirestore(app);
    } catch (error) {
      console.error("Firebase Initialization Error:", error);
      // Fallback to proxy to prevent build crash
      db = createDbProxy();
    }
  } else {
    db = createDbProxy();
  }
}

function createDbProxy(): Firestore {
  return new Proxy({} as Firestore, {
    get: (target, prop) => {
      if (prop === "collection" || prop === "doc" || prop === "where") {
        return () => {
          throw new Error(
            `Firebase Admin SDK not initialized correctly. Please check your FIREBASE_PRIVATE_KEY format in Vercel settings.`
          );
        };
      }
      return (target as any)[prop];
    }
  });
}

export { db };

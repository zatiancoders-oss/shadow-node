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
      // Robust cleaning of the private key
      // 1. Handle literal \n strings
      // 2. Remove any surrounding quotes
      // 3. Ensure actual newlines are preserved
      privateKey = privateKey
        .replace(/\\n/g, "\n")
        .trim();
        
      if (privateKey.startsWith('"') && privateKey.endsWith('"')) {
        privateKey = privateKey.substring(1, privateKey.length - 1);
      }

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

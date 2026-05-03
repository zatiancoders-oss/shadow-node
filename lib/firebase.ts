import { initializeApp, getApps, cert, App } from "firebase-admin/app";
import { getFirestore, Firestore } from "firebase-admin/firestore";

let app: App;
let db: Firestore;

if (typeof window === "undefined") {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (projectId && clientEmail && privateKey) {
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
  } else {
    // During build, if env vars are missing, we don't want to crash.
    // We'll throw a more descriptive error only when the DB is actually accessed.
    db = new Proxy({} as Firestore, {
      get: (target, prop) => {
        if (prop === "collection" || prop === "doc") {
          return () => {
            throw new Error(
              `Firebase Admin SDK not initialized. Please ensure FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY are set in your environment variables.`
            );
          };
        }
        return (target as any)[prop];
      }
    });
  }
}

export { db };

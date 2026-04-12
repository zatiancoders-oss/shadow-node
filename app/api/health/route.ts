import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    database: "Firebase Firestore",
    firebase_project: process.env.FIREBASE_PROJECT_ID || "MISSING",
    ptero_url_val: process.env.PTERODACTYL_URL ? `${process.env.PTERODACTYL_URL.substring(0, 15)}...` : "MISSING",
    node_env: process.env.NODE_ENV,
    ver: "5.0-firebase"
  });
}

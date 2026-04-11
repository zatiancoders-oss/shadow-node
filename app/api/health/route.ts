
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const envKeys = Object.keys(process.env).filter(k => 
    k.includes("DATABASE") || 
    k.includes("TURSO") || 
    k.includes("PTERO") || 
    k.includes("URL") ||
    k.includes("SECRET")
  );
  
  return NextResponse.json({
    status: "ok",
    environment_keys_found: envKeys,
    database_url_exists: !!process.env.DATABASE_URL,
    ptero_url_exists: !!process.env.PTERODACTYL_URL,
    node_env: process.env.NODE_ENV
  });
}

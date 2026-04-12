
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const db_url = process.env.DATABASE_URL;
  const ptero_url = process.env.PTERODACTYL_URL;
  const turso_token = process.env.TURSO_AUTH_TOKEN;
  
  return NextResponse.json({
    status: "ok",
    database_url_val: db_url ? `${db_url.substring(0, 10)}...` : "MISSING",
    ptero_url_val: ptero_url ? `${ptero_url.substring(0, 15)}...` : "MISSING",
    turso_token_exists: !!turso_token,
    node_env: process.env.NODE_ENV,
    ver: "3.0"
  });
}

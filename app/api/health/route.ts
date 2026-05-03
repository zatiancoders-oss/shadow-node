import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    database: "Supabase (PostgreSQL via Prisma)",
    ptero_url_val: process.env.PTERODACTYL_URL ? `${process.env.PTERODACTYL_URL.substring(0, 15)}...` : "MISSING",
    node_env: process.env.NODE_ENV,
    ver: "6.0-supabase"
  });
}

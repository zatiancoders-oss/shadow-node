import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { getAllPterodactylUsers } from "@/lib/pterodactyl";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const users = await getAllPterodactylUsers();
    return NextResponse.json(users);
  } catch (error: any) {
    console.error("Admin Panel Users Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

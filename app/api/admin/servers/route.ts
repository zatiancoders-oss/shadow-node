import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/firebase";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const serversSnap = await db.collection("servers").orderBy("createdAt", "desc").get();
    const servers = serversSnap.docs.map(d => ({ id: d.id, ...d.data() }));

    return NextResponse.json(servers);
  } catch (error: any) {
    console.error("Admin Servers Fetch Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

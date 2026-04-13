import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { getAllPterodactylServers, updatePterodactylServerBuild } from "@/lib/pterodactyl";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const servers = await getAllPterodactylServers();
    return NextResponse.json(servers);
  } catch (error: any) {
    console.error("Admin Panel Servers Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { serverId, memory, cpu, disk, swap, io, databases, backups, allocations } = body;

    // Call pterodactyl API to update limits
    const updated = await updatePterodactylServerBuild(
      serverId,
      {
        memory: memory || 0,
        cpu: cpu || 0,
        disk: disk || 0,
        swap: swap || 0,
        io: io || 500
      },
      {
        databases: databases || 0,
        backups: backups || 0,
        allocations: allocations || 0
      }
    );

    return NextResponse.json({ success: true, updated });
  } catch (error: any) {
    console.error("Admin Panel Server Update Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

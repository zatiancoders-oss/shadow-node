import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deletePterodactylServer } from "@/lib/pterodactyl";

export const dynamic = "force-dynamic";

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const resolvedParams = await params;
    const serverId = resolvedParams.id;

    const server = await prisma.server.findUnique({
      where: { id: serverId }
    });
    
    if (!server) {
      return NextResponse.json({ error: "Server not found" }, { status: 404 });
    }

    // Verify ownership
    if (server.userId !== userId) {
      return NextResponse.json({ error: "Unauthorized access to server" }, { status: 403 });
    }

    // Attempt to delete from Pterodactyl Panel
    if (server.panelId) {
      try {
        await deletePterodactylServer(server.panelId);
      } catch (err: any) {
        console.error("Failed to delete Pterodactyl server:", err);
      }
    }

    // Delete from Supabase
    await prisma.server.delete({
      where: { id: serverId }
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Server Delete Error:", error);
    return NextResponse.json({ error: error.message || "Failed to delete server" }, { status: 500 });
  }
}

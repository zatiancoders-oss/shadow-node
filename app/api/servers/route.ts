import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createPterodactylServer } from "@/lib/pterodactyl";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { name, software, memory, cpu, disk, databases, backups, allocations } = await req.json();
    const userId = (session.user as any).id;

    if (!name || !memory || !cpu || !disk) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const softwareInfo: Record<string, any> = {
      paper: { nestId: 1, eggId: 3, image: "ghcr.io/pterodactyl/yolks:java_17", startup: "java -Xms128M -Xmx{{SERVER_MEMORY}}M -XX:+UseG1GC -jar {{SERVER_JARFILE}}", env: { SERVER_JARFILE: "server.jar", MINECRAFT_VERSION: "latest", BUILD_NUMBER: "latest" } },
      spigot: { nestId: 1, eggId: 3, image: "ghcr.io/pterodactyl/yolks:java_17", startup: "java -Xms128M -Xmx{{SERVER_MEMORY}}M -jar {{SERVER_JARFILE}}", env: { SERVER_JARFILE: "server.jar", MINECRAFT_VERSION: "latest", BUILD_NUMBER: "latest" } },
      vanilla: { nestId: 1, eggId: 4, image: "ghcr.io/pterodactyl/yolks:java_17", startup: "java -Xms128M -Xmx{{SERVER_MEMORY}}M -jar {{SERVER_JARFILE}}", env: { SERVER_JARFILE: "server.jar", MINECRAFT_VERSION: "latest" } },
      forge: { nestId: 1, eggId: 2, image: "ghcr.io/pterodactyl/yolks:java_17", startup: "java -Xms128M -Xmx{{SERVER_MEMORY}}M -jar {{SERVER_JARFILE}}", env: { FORGE_VERSION: "1.20.1", SERVER_JARFILE: "server.jar" } },
      bungeecord: { nestId: 1, eggId: 1, image: "ghcr.io/pterodactyl/yolks:java_17", startup: "java -Xms128M -Xmx{{SERVER_MEMORY}}M -jar {{SERVER_JARFILE}}", env: { BEY_VERSION: "latest", SERVER_JARFILE: "bungeecord.jar" } },
      purpur: { nestId: 1, eggId: 3, image: "ghcr.io/pterodactyl/yolks:java_17", startup: "java -Xms128M -Xmx{{SERVER_MEMORY}}M -jar {{SERVER_JARFILE}}", env: { SERVER_JARFILE: "server.jar", MINECRAFT_VERSION: "latest", BUILD_NUMBER: "latest" } },
    };

    const selectedSoftware = softwareInfo[software] || softwareInfo.paper;

    // Get user from Supabase
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { servers: true }
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    if (!user.pterodactyl_id) {
      return NextResponse.json({ error: "Pterodactyl account not linked. Please contact support." }, { status: 400 });
    }

    // Calculate resource usage from user's servers
    const servers = user.servers;

    const usedMemory = servers.reduce((acc: number, s: any) => acc + (s.memory || 0), 0);
    const usedCpu = servers.reduce((acc: number, s: any) => acc + (s.cpu || 0), 0);
    const usedDisk = servers.reduce((acc: number, s: any) => acc + (s.disk || 0), 0);
    const usedDatabases = servers.reduce((acc: number, s: any) => acc + (s.databases || 0), 0);
    const usedBackups = servers.reduce((acc: number, s: any) => acc + (s.backups || 0), 0);
    const usedAllocations = servers.reduce((acc: number, s: any) => acc + (s.allocations || 0), 0);

    if (
      usedMemory + memory > user.memory_limit ||
      usedCpu + cpu > user.cpu_limit ||
      usedDisk + disk > user.disk_limit ||
      usedDatabases + (databases || 0) > user.databases_limit ||
      usedBackups + (backups || 0) > user.backups_limit ||
      usedAllocations + (allocations || 1) > user.allocations_limit
    ) {
      return NextResponse.json({ error: "Insufficient resources. You cannot exceed your assigned limits." }, { status: 400 });
    }

    // Create in Pterodactyl
    const pteroServer = await createPterodactylServer({
      name,
      user_id: user.pterodactyl_id,
      egg_id: selectedSoftware.eggId,
      nest_id: selectedSoftware.nestId,
      location_id: 1,
      docker_image: selectedSoftware.image,
      startup: selectedSoftware.startup,
      environment: selectedSoftware.env,
      limits: { memory, swap: 0, disk, io: 500, cpu },
      feature_limits: { databases: databases || 0, backups: backups || 0, allocations: allocations || 1 },
    } as any);

    // Save to Supabase (Prisma)
    const newServer = await prisma.server.create({
      data: {
        name,
        panelId: pteroServer.attributes.id,
        identifier: pteroServer.attributes.identifier,
        cpu,
        memory,
        disk,
        databases: databases || 0,
        backups: backups || 0,
        allocations: allocations || 1,
        plan: software || "custom",
        userId,
        status: "running",
      }
    });

    return NextResponse.json(newServer);
  } catch (error: any) {
    console.error("Server Creation Error:", error);
    return NextResponse.json({ error: error.message || "Failed to create server" }, { status: 500 });
  }
}

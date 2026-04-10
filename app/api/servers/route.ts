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

    // Software mapping with optimized startup flags
    const softwareInfo: Record<string, { nestId: number; eggId: number; image: string; startup?: string; env?: Record<string, any> }> = {
      paper: { 
        nestId: 1, eggId: 5, 
        image: "ghcr.io/pterodactyl/yolks:java_17",
        startup: "java -Xms128M -Xmx{{SERVER_MEMORY}}M -XX:+UseG1GC -XX:+ParallelRefProcEnabled -XX:MaxGCPauseMillis=200 -XX:+UnlockExperimentalVMOptions -XX:+DisableExplicitGC -XX:+AlwaysPreTouch -XX:G1NewSizePercent=30 -XX:G1MaxNewSizePercent=40 -XX:G1HeapRegionSize=8M -XX:G1ReservePercent=20 -XX:G1HeapWastePercent=5 -XX:G1MixedGCCountTarget=4 -XX:InitiatingHeapOccupancyPercent=15 -XX:G1MixedGCLiveThresholdPercent=90 -XX:G1RSetUpdatingPauseTimePercent=5 -XX:SurveyDuration=3 -XX:MaxTenuringThreshold=1 -Dusing.aikars.flags=https://mcflags.emc.gs -Daikars.new.flags=true -jar {{SERVER_JARFILE}}",
        env: { SERVER_JARFILE: "server.jar", MINECRAFT_VERSION: "latest" }
      },
      spigot: { 
        nestId: 1, eggId: 4, 
        image: "ghcr.io/pterodactyl/yolks:java_17",
        startup: "java -Xms128M -Xmx{{SERVER_MEMORY}}M -jar {{SERVER_JARFILE}}",
        env: { SERVER_JARFILE: "server.jar", MINECRAFT_VERSION: "latest" }
      },
      vanilla: { 
        nestId: 1, eggId: 1, 
        image: "ghcr.io/pterodactyl/yolks:java_17",
        startup: "java -Xms128M -Xmx{{SERVER_MEMORY}}M -jar {{SERVER_JARFILE}}",
        env: { SERVER_JARFILE: "server.jar", MINECRAFT_VERSION: "latest" }
      },
      forge: { 
        nestId: 1, eggId: 2, 
        image: "ghcr.io/pterodactyl/yolks:java_17",
        startup: "java -Xms128M -Xmx{{SERVER_MEMORY}}M -jar {{SERVER_JARFILE}}",
        env: { FORGE_VERSION: "1.20.1", SERVER_JARFILE: "server.jar" }
      },
      bungeecord: { 
        nestId: 1, eggId: 3, 
        image: "ghcr.io/pterodactyl/yolks:java_17",
        startup: "java -Xms128M -Xmx{{SERVER_MEMORY}}M -jar {{SERVER_JARFILE}}",
        env: { BEY_VERSION: "latest", SERVER_JARFILE: "bungeecord.jar" }
      },
      purpur: { 
        nestId: 1, eggId: 6, 
        image: "ghcr.io/pterodactyl/yolks:java_17",
        startup: "java -Xms128M -Xmx{{SERVER_MEMORY}}M -jar {{SERVER_JARFILE}}",
        env: { SERVER_JARFILE: "server.jar", MINECRAFT_VERSION: "latest" }
      },
    };

    const selectedSoftware = softwareInfo[software] || softwareInfo.paper;

    // 1. Get user and their current resources
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { servers: true }
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const typedUser = user as any;

    if (!typedUser.pterodactyl_id) {
       return NextResponse.json({ error: "Pterodactyl account not linked. Please contact support." }, { status: 400 });
    }

    // 2. Calculate current usage
    const usedMemory = user.servers.reduce((acc, s) => acc + (s as any).memory, 0);
    const usedCpu = user.servers.reduce((acc, s) => acc + (s as any).cpu, 0);
    const usedDisk = user.servers.reduce((acc, s) => acc + (s as any).disk, 0);
    const usedDatabases = user.servers.reduce((acc, s) => acc + (s as any).databases, 0);
    const usedBackups = user.servers.reduce((acc, s) => acc + (s as any).backups, 0);
    const usedAllocations = user.servers.reduce((acc, s) => acc + (s as any).allocations, 0);

    // 3. Check limits
    if (usedMemory + memory > typedUser.memory_limit ||
        usedCpu + cpu > typedUser.cpu_limit ||
        usedDisk + disk > typedUser.disk_limit ||
        usedDatabases + (databases || 0) > typedUser.databases_limit ||
        usedBackups + (backups || 0) > typedUser.backups_limit ||
        usedAllocations + (allocations || 1) > typedUser.allocations_limit) {
      return NextResponse.json({ 
        error: "Insufficient resources. You cannot exceed your assigned limits." 
      }, { status: 400 });
    }

    // 4. Create in Pterodactyl
    const pteroServer = await createPterodactylServer({
      name,
      user_id: typedUser.pterodactyl_id,
      egg_id: selectedSoftware.eggId,
      nest_id: selectedSoftware.nestId,
      location_id: 1, // Default Location
      docker_image: selectedSoftware.image,
      startup: selectedSoftware.startup,
      environment: selectedSoftware.env,
      limits: {
        memory,
        swap: 0,
        disk,
        io: 500,
        cpu,
      },
      feature_limits: {
        databases: databases || 0,
        backups: backups || 0,
        allocations: allocations || 1,
      }
    } as any);

    // 5. Save to local DB
    const server = await prisma.server.create({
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
        userId: typedUser.id,
        status: "installing"
      }
    } as any);

    return NextResponse.json(server);
  } catch (error: any) {
    console.error("Server Creation Error:", error);
    return NextResponse.json({ error: error.message || "Failed to create server" }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const PRICES: Record<string, number> = {
  memory: 100,      // 100 coins per 1GB (1024MB)
  cpu: 100,         // 100 coins per 100% CPU
  disk: 50,          // 50 coins per 10GB (10240MB)
  allocation: 50,    // 50 coins per 1 Allocation
  backup: 20,       // 20 coins per 1 Backup
  database: 20,     // 20 coins per 1 Database
};

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { resource, amount } = await req.json();
    const userId = (session.user as any).id;

    if (!resource || !amount || amount <= 0) {
      return NextResponse.json({ error: "Invalid resource or amount" }, { status: 400 });
    }

    if (!PRICES[resource]) {
      return NextResponse.json({ error: "Invalid resource type" }, { status: 400 });
    }

    const totalPrice = PRICES[resource] * amount;

    // 1. Get user coins
    const user = await prisma.user.findUnique({
      where: { id: userId }
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    if (user.coins < totalPrice) {
      return NextResponse.json({ error: "Coins kam hain, aur codes use karo" }, { status: 400 });
    }

    // 2. Map resource to DB field and actual increment value
    const resourceMap: Record<string, { field: string, increment: number }> = {
      memory: { field: "memory_limit", increment: amount * 1024 },
      cpu: { field: "cpu_limit", increment: amount * 100 },
      disk: { field: "disk_limit", increment: amount * 10240 },
      allocation: { field: "allocations_limit", increment: amount },
      backup: { field: "backups_limit", increment: amount },
      database: { field: "databases_limit", increment: amount },
    };

    const target = resourceMap[resource];

    // 3. Perform the purchase
    await prisma.user.update({
      where: { id: userId },
      data: {
        coins: { decrement: totalPrice },
        [target.field]: { increment: target.increment }
      }
    });

    return NextResponse.json({ 
      success: true, 
      message: `Successfully purchased ${amount} unit(s) of ${resource}!` 
    });

  } catch (error: any) {
    console.error("Purchase error:", error);
    return NextResponse.json({ error: "Failed to process purchase" }, { status: 500 });
  }
}

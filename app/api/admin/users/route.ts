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

    const snapshot = await db.collection("users").get();
    const users = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

    return NextResponse.json(users);
  } catch (error: any) {
    console.error("Fetch Users Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { userId, coins, role, memory_limit, disk_limit, cpu_limit } = await req.json();
    
    const updateData: any = {};
    if (coins !== undefined) updateData.coins = parseInt(coins);
    if (role !== undefined) updateData.role = role;
    if (memory_limit !== undefined) updateData.memory_limit = parseInt(memory_limit);
    if (disk_limit !== undefined) updateData.disk_limit = parseInt(disk_limit);
    if (cpu_limit !== undefined) updateData.cpu_limit = parseInt(cpu_limit);

    await db.collection("users").doc(userId).update(updateData);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

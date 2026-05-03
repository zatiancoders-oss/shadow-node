import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { code } = await req.json();
    const userId = (session.user as any).id;

    if (!code) {
      return NextResponse.json({ error: "Code is required" }, { status: 400 });
    }

    // Find the code in Supabase
    const existingCode = await prisma.code.findUnique({
      where: { code }
    });

    if (!existingCode) {
      return NextResponse.json({ error: "Invalid code" }, { status: 404 });
    }

    // Check if user already used it
    const alreadyUsed = await prisma.userCode.findUnique({
      where: {
        userId_codeId: {
          userId: userId,
          codeId: existingCode.id
        }
      }
    });

    if (alreadyUsed) {
      return NextResponse.json({ error: "You have already redeemed this code" }, { status: 400 });
    }

    // Check usage limit
    if (existingCode.usedCount >= existingCode.maxUses) {
      return NextResponse.json({ error: "Code reached maximum uses" }, { status: 400 });
    }

    // Check expiry
    if (existingCode.expiresAt && existingCode.expiresAt < new Date()) {
      return NextResponse.json({ error: "Code has expired" }, { status: 400 });
    }

    // Apply rewards in a transaction
    await prisma.$transaction([
      // Update User rewards
      prisma.user.update({
        where: { id: userId },
        data: {
          coins: { increment: existingCode.coins || 0 },
          memory_limit: { increment: existingCode.memory || 0 },
          cpu_limit: { increment: existingCode.cpu || 0 },
          disk_limit: { increment: existingCode.disk || 0 },
        }
      }),
      // Create UserCode record
      prisma.userCode.create({
        data: {
          userId: userId,
          codeId: existingCode.id
        }
      }),
      // Increment Code usage
      prisma.code.update({
        where: { id: existingCode.id },
        data: {
          usedCount: { increment: 1 }
        }
      })
    ]);

    return NextResponse.json({
      success: true,
      message: "Code redeemed successfully!",
      rewards: { 
        coins: existingCode.coins, 
        memory: existingCode.memory, 
        cpu: existingCode.cpu, 
        disk: existingCode.disk 
      }
    });

  } catch (error: any) {
    console.error("Redeem code error:", error);
    return NextResponse.json({ error: "Failed to redeem code" }, { status: 500 });
  }
}

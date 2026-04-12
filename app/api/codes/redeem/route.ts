import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/firebase";
import { FieldValue } from "firebase-admin/firestore";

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

    // Find the code
    const codeSnap = await db.collection("codes").where("code", "==", code).limit(1).get();
    if (codeSnap.empty) {
      return NextResponse.json({ error: "Invalid code" }, { status: 404 });
    }

    const codeDoc = codeSnap.docs[0];
    const existingCode = codeDoc.data();

    // Check if user already used it
    const usedSnap = await db.collection("userCodes")
      .where("userId", "==", userId)
      .where("codeId", "==", codeDoc.id)
      .limit(1).get();
    if (!usedSnap.empty) {
      return NextResponse.json({ error: "You have already redeemed this code" }, { status: 400 });
    }

    // Check usage limit
    if (existingCode.usedCount >= existingCode.maxUses) {
      return NextResponse.json({ error: "Code reached maximum uses" }, { status: 400 });
    }

    // Check expiry
    if (existingCode.expiresAt && existingCode.expiresAt.toDate() < new Date()) {
      return NextResponse.json({ error: "Code has expired" }, { status: 400 });
    }

    // Apply rewards in batch
    const batch = db.batch();

    const userRef = db.collection("users").doc(userId);
    batch.update(userRef, {
      coins: FieldValue.increment(existingCode.coins || 0),
      memory_limit: FieldValue.increment(existingCode.memory || 0),
      cpu_limit: FieldValue.increment(existingCode.cpu || 0),
      disk_limit: FieldValue.increment(existingCode.disk || 0),
    });

    const userCodeRef = db.collection("userCodes").doc();
    batch.set(userCodeRef, { userId, codeId: codeDoc.id, createdAt: FieldValue.serverTimestamp() });

    batch.update(codeDoc.ref, { usedCount: FieldValue.increment(1) });

    await batch.commit();

    return NextResponse.json({
      success: true,
      message: "Code redeemed successfully!",
      rewards: { coins: existingCode.coins, memory: existingCode.memory, cpu: existingCode.cpu, disk: existingCode.disk }
    });

  } catch (error: any) {
    console.error("Redeem code error:", error);
    return NextResponse.json({ error: "Failed to redeem code" }, { status: 500 });
  }
}

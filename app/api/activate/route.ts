import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/firebase";
import { FieldValue } from "firebase-admin/firestore";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user || !session.user.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { plan, transactionId, amount } = await req.json();

    if (!transactionId) {
      return NextResponse.json({ error: "Transaction ID is required" }, { status: 400 });
    }

    const plans: Record<string, any> = {
      starter: { cpu_limit: 200, memory_limit: 4096, disk_limit: 40960, databases_limit: 3, backups_limit: 3, allocations_limit: 1 },
      premium: { cpu_limit: 400, memory_limit: 8192, disk_limit: 81920, databases_limit: 5, backups_limit: 5, allocations_limit: 3 },
      enterprise: { cpu_limit: 800, memory_limit: 16384, disk_limit: 163840, databases_limit: 10, backups_limit: 10, allocations_limit: 5 },
    };

    const selectedPlan = plans[plan];
    if (!selectedPlan) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
    }

    // Check if transaction ID already used
    const txCheck = await db.collection("payments").where("transactionId", "==", transactionId).limit(1).get();
    if (!txCheck.empty) {
      return NextResponse.json({ error: "This Transaction ID has already been used" }, { status: 400 });
    }

    // Get user
    const userSnap = await db.collection("users").where("email", "==", session.user.email).limit(1).get();
    if (userSnap.empty) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
    const userDoc = userSnap.docs[0];

    // Create payment record
    await db.collection("payments").add({
      transactionId,
      amount,
      plan,
      status: "pending",
      userId: userDoc.id,
      userEmail: session.user.email,
      createdAt: FieldValue.serverTimestamp(),
    });

    // Update user limits
    await userDoc.ref.update(selectedPlan);

    return NextResponse.json({ success: true, message: `Plan ${plan} activated successfully! Transaction ID recorded.` });

  } catch (error: any) {
    console.error("Activation Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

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
      // Budget plans can be added here if needed for automated activation
    };

    const selectedPlan = plans[plan];
    if (!selectedPlan) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
    }

    // Check if transaction ID already used
    const txCheck = await prisma.payment.findUnique({
      where: { transactionId }
    });
    
    if (txCheck) {
      return NextResponse.json({ error: "This Transaction ID has already been used" }, { status: 400 });
    }

    // Get user
    const user = await prisma.user.findUnique({
      where: { email: session.user.email }
    });
    
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Create payment record and update user limits in a transaction
    await prisma.$transaction([
      prisma.payment.create({
        data: {
          transactionId,
          amount: parseFloat(amount) || 0,
          plan,
          status: "pending",
          userId: user.id,
        }
      }),
      prisma.user.update({
        where: { id: user.id },
        data: selectedPlan
      })
    ]);

    return NextResponse.json({ success: true, message: `Plan ${plan} activated successfully! Transaction ID recorded.` });

  } catch (error: any) {
    console.error("Activation Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

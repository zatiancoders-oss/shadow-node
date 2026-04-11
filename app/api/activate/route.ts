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

    const plans = {
      starter: {
        cpu_limit: 200,
        memory_limit: 4096,
        disk_limit: 40960,
        databases_limit: 3,
        backups_limit: 3,
        allocations_limit: 1,
      },
      premium: {
        cpu_limit: 400,
        memory_limit: 8192,
        disk_limit: 81920,
        databases_limit: 5,
        backups_limit: 5,
        allocations_limit: 3,
      },
      enterprise: {
        cpu_limit: 800,
        memory_limit: 16384,
        disk_limit: 163840,
        databases_limit: 10,
        backups_limit: 10,
        allocations_limit: 5,
      },
    };

    const selectedPlan = plans[plan as keyof typeof plans];

    if (!selectedPlan) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
    }

    // 1. Check if Transaction ID already exists (prevent reuse)
    const existingPayment = await prisma.payment.findUnique({
      where: { transactionId }
    });

    if (existingPayment) {
      return NextResponse.json({ error: "This Transaction ID has already been used" }, { status: 400 });
    }

    // 2. Create the payment record
    await prisma.payment.create({
      data: {
        transactionId,
        amount,
        plan,
        status: "approved", // auto-approving for instant activation as requested
        userId: (session.user as any).id
      }
    });

    // 3. Update user limits in database
    await prisma.user.update({
      where: { email: session.user.email },
      data: {
        ...selectedPlan,
      },
    });

    return NextResponse.json({ 
      success: true, 
      message: `Plan ${plan} activated successfully! Transaction ID recorded.`,
    });

  } catch (error: any) {
    console.error("Activation Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

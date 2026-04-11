import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    // Secure it: Only ADMIN role can access
    if (!session || (session.user as any).role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const payments = await prisma.payment.findMany({
      include: {
        user: {
          select: {
            email: true,
            username: true,
          }
        }
      },
      orderBy: {
        createdAt: "desc"
      }
    });

    return NextResponse.json(payments);

  } catch (error: any) {
    console.error("Admin Payments Fetch Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// Optional: Add a POST or PATCH route here if you want to allow Admin to change payment status (Approve/Reject)
export async function PATCH(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { paymentId, status } = await req.json();

    const updatedPayment = await prisma.payment.update({
      where: { id: paymentId },
      data: { status }
    });

    return NextResponse.json({ success: true, payment: updatedPayment });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

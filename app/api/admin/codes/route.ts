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

    const snapshot = await db.collection("codes").get();
    const codes = snapshot.docs.map(doc => doc.data());

    return NextResponse.json(codes);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { code, coins, uses } = await req.json();
    
    if (!code || coins === undefined || uses === undefined) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const docRef = db.collection("codes").doc(code);
    await docRef.set({
      code,
      coins: parseInt(coins),
      uses: parseInt(uses),
    });

    return NextResponse.json({ success: true, code, coins, uses });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

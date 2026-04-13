import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/firebase";
import { getPterodactylUser } from "@/lib/pterodactyl";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const userDoc = await db.collection("users").doc((session.user as any).id).get();
    if (!userDoc.exists) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
    const user = userDoc.data();
    if (!user?.pterodactyl_id) {
      return NextResponse.json({ error: "No panel account linked" }, { status: 404 });
    }

    const pteroUser = await getPterodactylUser(user.pterodactyl_id);
    if (!pteroUser) {
      return NextResponse.json({ error: "Panel account not found" }, { status: 404 });
    }

    return NextResponse.json({
      username: pteroUser.username,
      email: pteroUser.email,
      panel_url: process.env.PTERODACTYL_URL,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

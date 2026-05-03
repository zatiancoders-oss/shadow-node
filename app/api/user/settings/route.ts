import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { updatePterodactylUser } from "@/lib/pterodactyl";
import bcrypt from "bcryptjs";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { email, password } = await req.json();
    const userId = (session.user as any).id;

    const user = await prisma.user.findUnique({
      where: { id: userId }
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const updates: any = {};
    const pteroUpdates: any = {};

    // Handle Email Change
    if (email && email !== user?.email) {
      const emailLower = email.trim().toLowerCase();
      // Check if email already taken in Supabase
      const emailCheck = await prisma.user.findUnique({
        where: { email: emailLower }
      });
      if (emailCheck) {
        return NextResponse.json({ error: "Email already taken" }, { status: 400 });
      }
      updates.email = emailLower;
      pteroUpdates.email = emailLower;
    }

    // Handle Password Change
    if (password) {
      const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
      if (!passwordRegex.test(password)) {
        return NextResponse.json({ error: "Password must be at least 8 characters, with 1 uppercase, 1 lowercase, and 1 number." }, { status: 400 });
      }
      updates.password = await bcrypt.hash(password, 10);
      pteroUpdates.password = password;
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ error: "No changes provided" }, { status: 400 });
    }

    // 1. Update Pterodactyl if linked
    if (user?.pterodactyl_id) {
       try {
         await updatePterodactylUser(user.pterodactyl_id, pteroUpdates);
       } catch (pteroErr: any) {
         return NextResponse.json({ error: `Panel Update Failed: ${pteroErr.message}` }, { status: 500 });
       }
    }

    // 2. Update Supabase
    await prisma.user.update({
      where: { id: userId },
      data: updates
    });

    return NextResponse.json({ success: true, message: "Account settings updated successfully!" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

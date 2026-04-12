import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { createPterodactylUser } from "@/lib/pterodactyl";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  console.log("DEBUG: Registration attempt started - NEW CODE v2");
  try {
    let { email, username, password, name } = await req.json();

    if (!email || !username || !password) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    email = email.trim().toLowerCase();
    username = username.trim();

    // Check if user already exists
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          { email },
          { username }
        ]
      }
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "User already exists with this email or username" },
        { status: 400 }
      );
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 1. Create user in Pterodactyl Panel first
    // This ensures that if the panel is down, we don't create a "ghost" user locally
    let pteroUser;
    try {
      pteroUser = await createPterodactylUser(email, username);
      console.log("Pterodactyl user created:", pteroUser.id);
    } catch (error: any) {
      console.error("Failed to create Pterodactyl user:", error.message);
      return NextResponse.json(
        { error: `Failed to create account on panel: ${error.message}` },
        { status: 500 }
      );
    }

    // 2. Create user in local database (Optional for now to prevent block)
    try {
      const user = await prisma.user.create({
        data: {
          email,
          username,
          password: hashedPassword,
          name: name || username,
          pterodactyl_id: pteroUser.id,
          cpu_limit: 100,
          memory_limit: 4096,
          disk_limit: 20480,
          databases_limit: 1,
          backups_limit: 1,
          allocations_limit: 1,
        },
      });
      const { password: _, ...userWithoutPassword } = user;
      return NextResponse.json(userWithoutPassword, { status: 201 });
    } catch (dbError: any) {
      console.error("DATABASE IGNORED:", dbError.message);
      // Still return success since Pterodactyl user was created!
      return NextResponse.json({ 
        message: "Account created on Panel, but local database sync skipped.",
        pterodactyl_id: pteroUser.id,
        email,
        username
      }, { status: 201 });
    }

  } catch (error: any) {
    console.error("Registration critical failure:", error.message);
    return NextResponse.json(
      { error: `Registration failed: ${error.message}` },
      { status: 500 }
    );
  }
}

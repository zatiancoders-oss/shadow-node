import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { createPterodactylUser, updatePterodactylUser } from "@/lib/pterodactyl";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  console.log("DEBUG: Registration attempt started - SUPABASE/PRISMA");
  try {
    let { email, username, password, name } = await req.json();

    if (!email || !username || !password) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    email = email.trim().toLowerCase();
    username = username.trim().toLowerCase();

    // Username Validation (Pterodactyl Requirements)
    const usernameRegex = /^[a-zA-Z0-9]+$/;
    if (!usernameRegex.test(username)) {
      return NextResponse.json({ error: "Username must be alphanumeric (no spaces or special characters)." }, { status: 400 });
    }

    // Simplified Password Validation (8 chars, 1 Number)
    const passwordRegex = /^(?=.*\d).{8,}$/;
    if (!passwordRegex.test(password)) {
      return NextResponse.json({ error: "Password must be at least 8 characters long and include a number." }, { status: 400 });
    }

    // Check if user already exists in Supabase
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          { email: email },
          { username: username }
        ]
      }
    });

    if (existingUser) {
      return NextResponse.json({ error: "User already exists with this email or username" }, { status: 400 });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create Pterodactyl user
    let pteroUser;
    try {
      pteroUser = await createPterodactylUser(email, username, password);
      
      // DOUBLE SYNC: Force update password right after creation to ensure it takes effect
      try {
        await updatePterodactylUser(pteroUser.id, { password });
        console.log("Pterodactyl password double-synced for:", pteroUser.id);
      } catch (syncErr: any) {
        console.warn("Double-sync failed, but user was created:", syncErr.message);
      }

      console.log("Pterodactyl user created:", pteroUser.id);
    } catch (error: any) {
      console.error("Failed to create Pterodactyl user:", error.message);
      return NextResponse.json({ error: `Failed to create account on panel: ${error.message}` }, { status: 500 });
    }

    // Create user in Supabase (Prisma)
    const newUser = await prisma.user.create({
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
        coins: 0,
        role: "USER",
      }
    });

    const { password: _, ...userWithoutPassword } = newUser;
    return NextResponse.json(userWithoutPassword, { status: 201 });

  } catch (error: any) {
    console.error("Registration error:", error.message);
    return NextResponse.json({ error: `Registration failed: ${error.message}` }, { status: 500 });
  }
}

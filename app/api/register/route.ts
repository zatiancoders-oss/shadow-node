import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { db } from "@/lib/firebase";
import { createPterodactylUser } from "@/lib/pterodactyl";
import { FieldValue } from "firebase-admin/firestore";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  console.log("DEBUG: Registration attempt started - FIREBASE v1");
  try {
    let { email, username, password, name } = await req.json();

    if (!email || !username || !password) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    email = email.trim().toLowerCase();
    username = username.trim();

    // Check if user already exists
    const emailCheck = await db.collection("users").where("email", "==", email).limit(1).get();
    if (!emailCheck.empty) {
      return NextResponse.json({ error: "User already exists with this email or username" }, { status: 400 });
    }
    const usernameCheck = await db.collection("users").where("username", "==", username).limit(1).get();
    if (!usernameCheck.empty) {
      return NextResponse.json({ error: "User already exists with this email or username" }, { status: 400 });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create Pterodactyl user
    let pteroUser;
    try {
      pteroUser = await createPterodactylUser(email, username);
      console.log("Pterodactyl user created:", pteroUser.id);
    } catch (error: any) {
      console.error("Failed to create Pterodactyl user:", error.message);
      return NextResponse.json({ error: `Failed to create account on panel: ${error.message}` }, { status: 500 });
    }

    // Create user in Firestore
    const userRef = db.collection("users").doc();
    const userData = {
      id: userRef.id,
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
      createdAt: FieldValue.serverTimestamp(),
    };
    await userRef.set(userData);

    const { password: _, ...userWithoutPassword } = userData;
    return NextResponse.json(userWithoutPassword, { status: 201 });

  } catch (error: any) {
    console.error("Registration error:", error.message);
    return NextResponse.json({ error: `Registration failed: ${error.message}` }, { status: 500 });
  }
}

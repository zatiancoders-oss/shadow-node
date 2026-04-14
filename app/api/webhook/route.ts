import { NextResponse } from "next/server";
import Stripe from "stripe";
import { headers } from "next/headers";
import { 
  createPterodactylServer, 
  getPterodactylUserByEmail, 
  createPterodactylUser 
} from "@/lib/pterodactyl";
import { db } from "@/lib/firebase";
import { FieldValue } from "firebase-admin/firestore";
import bcrypt from "bcryptjs";

export const dynamic = "force-dynamic";

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

const PLAN_CONFIGS = {
  starter: { memory: 4096, cpu: 200, disk: 40960, egg_id: 3, nest_id: 1, location_id: 1 },
  premium: { memory: 8192, cpu: 400, disk: 81920, egg_id: 3, nest_id: 1, location_id: 1 },
  enterprise: { memory: 16384, cpu: 800, disk: 163840, egg_id: 3, nest_id: 1, location_id: 1 },
  dirt: { memory: 2048, cpu: 100, disk: 20480, egg_id: 3, nest_id: 1, location_id: 1 },
  stone: { memory: 4096, cpu: 200, disk: 40960, egg_id: 3, nest_id: 1, location_id: 1 },
  iron: { memory: 6144, cpu: 300, disk: 61440, egg_id: 3, nest_id: 1, location_id: 1 },
  gold: { memory: 8192, cpu: 400, disk: 81920, egg_id: 3, nest_id: 1, location_id: 1 },
  diamond: { memory: 12288, cpu: 600, disk: 122880, egg_id: 3, nest_id: 1, location_id: 1 },
  netherite: { memory: 16384, cpu: 800, disk: 163840, egg_id: 3, nest_id: 1, location_id: 1 },
};


export async function POST(req: Request) {
  try {
    if (!process.env.STRIPE_SECRET_KEY) {
      return NextResponse.json({ error: "Missing key" }, { status: 500 });
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: "2025-02-24-preview" as any,
    });

    const body = await req.text();
    const signature = (await headers()).get("stripe-signature") as string;

    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret!);
    } catch (err: any) {
      return NextResponse.json({ error: err.message }, { status: 400 });
    }

    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      const customerEmail = session.customer_details?.email;
      const plan = session.metadata?.plan as keyof typeof PLAN_CONFIGS;

      if (customerEmail && plan && PLAN_CONFIGS[plan]) {
        try {
          // Generate a random secure password for both Pterodactyl and Firebase
          const randomPass = Math.random().toString(36).slice(-10);

          let pteroUser = await getPterodactylUserByEmail(customerEmail);
          if (!pteroUser) {
            const username = customerEmail.split("@")[0];
            pteroUser = await createPterodactylUser(customerEmail, username, randomPass);
          }

          const config = PLAN_CONFIGS[plan];
          const server = await createPterodactylServer({
            name: `${plan.toUpperCase()}-${Math.floor(Math.random() * 1000)}`,
            user_id: pteroUser.id,
            egg_id: config.egg_id,
            nest_id: config.nest_id,
            location_id: config.location_id,
            limits: { memory: config.memory, swap: 0, disk: config.disk, io: 500, cpu: config.cpu },
            feature_limits: { databases: 1, backups: 1, allocations: 1 },
          });

          // Find user in Firestore
          const userSnap = await db.collection("users").where("email", "==", customerEmail).limit(1).get();
          let userDocId;
          
          if (!userSnap.empty) {
            userDocId = userSnap.docs[0].id;
          } else {
            // Register the user since they don't exist
            const userRef = db.collection("users").doc();
            userDocId = userRef.id;
            
            // Generate a random secure password since they purchased without an account
            const hashedPassword = await bcrypt.hash(randomPass, 10);
            
            await userRef.set({
              id: userDocId,
              email: customerEmail,
              username: customerEmail.split("@")[0],
              password: hashedPassword,
              name: customerEmail.split("@")[0],
              pterodactyl_id: pteroUser.id,
              cpu_limit: 200,
              memory_limit: 8192,
              disk_limit: 40960,
              databases_limit: 1,
              backups_limit: 1,
              allocations_limit: 1,
              coins: 0,
              role: "USER",
              createdAt: FieldValue.serverTimestamp(),
            });
          }

          const serverRef = db.collection("servers").doc();
          await serverRef.set({
            id: serverRef.id,
            name: server.attributes.name,
            panelId: server.attributes.id,
            identifier: server.attributes.identifier,
            plan,
            status: "running",
            userId: userDocId,
            cpu: config.cpu,
            memory: config.memory,
            disk: config.disk,
            databases: 1,
            backups: 1,
            allocations: 1,
            createdAt: FieldValue.serverTimestamp(),
          });
        } catch (error) {
          console.error("Error during server creation:", error);
        }
      }
    }

    return NextResponse.json({ received: true });
  } catch (err: any) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

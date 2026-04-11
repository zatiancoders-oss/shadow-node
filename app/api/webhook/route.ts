import { NextResponse } from "next/server";
import Stripe from "stripe";
import { headers } from "next/headers";
import { 
  createPterodactylServer, 
  getPterodactylUserByEmail, 
  createPterodactylUser 
} from "@/lib/pterodactyl";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

const PLAN_CONFIGS = {
  starter: { 
    memory: 4096,   // 4GB RAM
    cpu: 200,      // 2 vCPU
    disk: 40960,   // 40GB NVMe
    egg_id: 1, 
    nest_id: 1, 
    location_id: 1 
  },
  premium: { 
    memory: 8192,   // 8GB RAM
    cpu: 400,      // 4 vCPU
    disk: 81920,   // 80GB NVMe
    egg_id: 1, 
    nest_id: 1, 
    location_id: 1 
  },
  enterprise: { 
    memory: 16384,  // 16GB RAM
    cpu: 800,      // 8 vCPU
    disk: 163840,  // 160GB NVMe
    egg_id: 1, 
    nest_id: 1, 
    location_id: 1 
  },
};

export async function POST(req: Request) {
  try {
    if (!process.env.STRIPE_SECRET_KEY) {
      console.warn("STRIPE_SECRET_KEY is missing.");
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
    console.error(`Webhook signature verification failed: ${err.message}`);
    return NextResponse.json({ error: err.message }, { status: 400 });
  }

  // Handle successful payment
  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const customerEmail = session.customer_details?.email;
    const plan = session.metadata?.plan as keyof typeof PLAN_CONFIGS;

    if (customerEmail && plan && PLAN_CONFIGS[plan]) {
      try {
        console.log(`Processing payment for ${customerEmail}, plan: ${plan}`);

        // 1. Check if user exists on Pterodactyl
        let pteroUser = await getPterodactylUserByEmail(customerEmail);
        
        if (!pteroUser) {
          // 2. Create user if they don't exist
          const username = customerEmail.split("@")[0];
          pteroUser = await createPterodactylUser(customerEmail, username);
          console.log(`Created new Pterodactyl user: ${username}`);
        }

        // 3. Create Server
        const config = PLAN_CONFIGS[plan];
        const server = await createPterodactylServer({
          name: `${plan.toUpperCase()}-${Math.floor(Math.random() * 1000)}`,
          user_id: pteroUser.id,
          egg_id: config.egg_id,
          nest_id: config.nest_id,
          location_id: config.location_id,
          limits: {
            memory: config.memory,
            swap: 0,
            disk: config.disk,
            io: 500,
            cpu: config.cpu,
          },
          feature_limits: {
            databases: 1,
            backups: 1,
            allocations: 1,
          },
        });

        console.log(`Server created successfully on Panel: ${server.attributes.identifier}`);
        
        // 4. Record Server in Local DB
        const localUser = await prisma.user.findUnique({
          where: { email: customerEmail }
        });

        if (localUser) {
          await prisma.server.create({
            data: {
              name: server.attributes.name,
              panelId: server.attributes.id,
              identifier: server.attributes.identifier,
              plan: plan,
              status: "running", // Ptero starts it immediately usually
              userId: localUser.id,
            }
          });
          console.log(`Server recorded in local database for user ${localUser.id}`);
        } else {
          console.warn(`Could not find local user ${customerEmail} to link server ${server.attributes.identifier}`);
        }
        
        // TODO: Send email to user with credentials
      } catch (error) {
        console.error("Critical error during server creation:", error);
        // This should trigger an alert to the admin
      }
    }
  }

  return NextResponse.json({ received: true });
}

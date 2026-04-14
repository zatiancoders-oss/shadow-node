import { NextResponse } from "next/server";
import Stripe from "stripe";

export const dynamic = "force-dynamic";

const PLANS = {
  starter: { name: "Starter Plan", price: 499 },
  premium: { name: "Premium Plan", price: 1299 },
  enterprise: { name: "Enterprise Plan", price: 2499 },
  dirt: { name: "Dirt Plan", price: 50 },
  stone: { name: "Stone Plan", price: 100 },
  iron: { name: "Iron Plan", price: 150 },
  gold: { name: "Gold Plan", price: 200 },
  diamond: { name: "Diamond Plan", price: 300 },
  netherite: { name: "Netherite Plan", price: 400 },
};


export async function POST(req: Request) {
  try {
    if (!process.env.STRIPE_SECRET_KEY) {
       console.warn("STRIPE_SECRET_KEY is missing during build/runtime.");
       return NextResponse.json({ error: "Service unavailable" }, { status: 503 });
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: "2025-02-24-preview" as any,
    });
    const { plan } = await req.json();
    const selectedPlan = PLANS[plan as keyof typeof PLANS];

    if (!selectedPlan) {
      return NextResponse.json({ error: "Invalid plan selected" }, { status: 400 });
    }

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: selectedPlan.name,
              description: `High-performance hosting for ${selectedPlan.name}`,
            },
            unit_amount: selectedPlan.price,
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${process.env.NEXT_PUBLIC_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_URL}/checkout?plan=${plan}`,
      metadata: {
        plan: plan,
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    console.error("Stripe Session Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

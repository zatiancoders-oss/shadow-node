"use client";

import { motion } from "framer-motion";
import { Check, Zap, Server, Shield } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Starter",
    price: "4.99",
    description: "Perfect for small communities.",
    features: [
      "4GB DDR4 RAM",
      "2 vCPU Cores",
      "40GB NVMe SSD",
      "DDoS Protection",
      "Instant Setup",
    ],
    highlight: false,
    icon: Zap,
  },
  {
    name: "Premium",
    price: "12.99",
    description: "Most popular for growing servers.",
    features: [
      "8GB DDR4 RAM",
      "4 vCPU Cores",
      "80GB NVMe SSD",
      "Priority Support",
      "Daily Backups",
      "Custom Subdomain",
    ],
    highlight: true,
    icon: Server,
  },
  {
    name: "Enterprise",
    price: "24.99",
    description: "Unlimited power for large networks.",
    features: [
      "16GB DDR4 RAM",
      "8 vCPU Cores",
      "160GB NVMe SSD",
      "Dedicated Manager",
      "Multi-region",
      "White-label",
    ],
    highlight: false,
    icon: Shield,
  },
];

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  return (
    <section id="pricing" className="py-24 px-6 bg-slate-900/40 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-orbitron font-bold mb-4 uppercase"
          >
            Flexible <span className="text-primary text-glow">Pricing</span>
          </motion.h2>
          <p className="text-slate-400 mb-10">Choose a plan that fits your vision.</p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mb-12">
            <span className={cn("text-sm transition-colors", billingCycle === "monthly" ? "text-white" : "text-slate-500")}>Monthly</span>
            <button 
              onClick={() => setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly")}
              className="w-14 h-7 bg-slate-800 rounded-full p-1 relative transition-colors hover:bg-slate-700"
            >
              <motion.div 
                animate={{ x: billingCycle === "monthly" ? 0 : 28 }}
                className="w-5 h-5 bg-primary rounded-full"
              />
            </button>
            <span className={cn("text-sm transition-colors", billingCycle === "yearly" ? "text-white" : "text-slate-500")}>
              Yearly <span className="text-xs text-primary font-bold bg-primary/10 px-2 py-0.5 rounded-full ml-1">Save 20%</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={cn(
                "relative glass rounded-3xl p-8 border transition-all duration-300 flex flex-col",
                plan.highlight 
                  ? "border-primary border-glow scale-105 z-10 bg-primary/5" 
                  : "border-slate-800 hover:border-slate-700"
              )}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-slate-900 text-[10px] font-black uppercase px-4 py-1 rounded-full tracking-widest">
                  Best Value
                </div>
              )}

              <div className="flex items-center gap-3 mb-6">
                <div className={cn("p-3 rounded-2xl", plan.highlight ? "bg-primary/20" : "bg-slate-800")}>
                  <plan.icon className={cn("w-6 h-6", plan.highlight ? "text-primary" : "text-slate-400")} />
                </div>
                <div>
                  <h3 className="text-2xl font-orbitron font-bold text-white">{plan.name}</h3>
                </div>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-white">${plan.price}</span>
                  <span className="text-slate-500 text-sm">/mo</span>
                </div>
                <p className="text-slate-400 text-sm mt-2">{plan.description}</p>
              </div>

              <div className="space-y-4 mb-10 flex-1">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-slate-300 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <button
                className={cn(
                  "w-full py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2",
                  plan.highlight 
                    ? "bg-primary text-slate-900 border-glow" 
                    : "bg-slate-800 text-white hover:bg-slate-700 border border-slate-700"
                )}
                onClick={() => window.location.href = `/checkout?plan=${plan.name.toLowerCase()}`}
              >
                Buy Now
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

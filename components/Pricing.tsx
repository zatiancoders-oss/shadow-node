"use client";

import { motion } from "framer-motion";
import { Check, Zap, Server, Shield, MapPin, Star } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const premiumPlans = [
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

const budgetPlans = [
  {
    name: "Dirt",
    price: "0.50",
    inr: "40",
    description: "Basic entry-level server.",
    features: ["2GB DDR4 RAM", "1 vCPU Core", "20GB NVMe SSD", "India Location", "Pterodactyl Panel"],
    highlight: false,
    icon: Zap,
  },
  {
    name: "Stone",
    price: "1.00",
    inr: "80",
    description: "Standard budget hosting.",
    features: ["4GB DDR4 RAM", "2 vCPU Cores", "40GB NVMe SSD", "India Location", "Instant Setup"],
    highlight: false,
    icon: Server,
  },
  {
    name: "Iron",
    price: "1.50",
    inr: "120",
    description: "Balanced budget power.",
    features: ["6GB DDR4 RAM", "3 vCPU Cores", "60GB NVMe SSD", "India Location", "DDoS Protected"],
    highlight: true,
    icon: Shield,
  },
  {
    name: "Gold",
    price: "2.00",
    inr: "160",
    description: "High capacity budget.",
    features: ["8GB DDR4 RAM", "4 vCPU Cores", "80GB NVMe SSD", "India Location", "99.9% Uptime"],
    highlight: false,
    icon: Zap,
  },
  {
    name: "Diamond",
    price: "3.00",
    inr: "240",
    description: "Elite budget performance.",
    features: ["12GB DDR4 RAM", "6 vCPU Cores", "120GB NVMe SSD", "Best for Large Maps", "Priority Support"],
    highlight: false,
    icon: Server,
  },
  {
    name: "Netherite",
    price: "4.00",
    inr: "320",
    description: "The ultimate budget experience.",
    features: ["16GB DDR4 RAM", "8 vCPU Cores", "160GB NVMe SSD", "Extreme Resources", "All Features Incl."],
    highlight: true,
    icon: Shield,
  },
];

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  return (
    <section id="pricing" className="py-24 px-6 bg-slate-900/40 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-6"
          >
            <Star className="w-3 h-3" />
            Pricing Plans
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-orbitron font-bold mb-4 uppercase"
          >
            Deploy Your <span className="text-primary text-glow">Vision</span>
          </motion.h2>
          <p className="text-slate-400 mb-10 max-w-xl mx-auto">
            Choose between our high-performance Premium Series or our cost-effective Budget Series.
          </p>

          <div className="flex items-center justify-center gap-4 mb-20">
            <span className={cn("text-sm font-bold transition-colors", billingCycle === "monthly" ? "text-white" : "text-slate-500")}>Monthly</span>
            <button 
              onClick={() => setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly")}
              className="w-14 h-7 bg-slate-800 rounded-full p-1 relative transition-colors hover:bg-slate-700 border border-slate-700"
            >
              <motion.div 
                animate={{ x: billingCycle === "monthly" ? 0 : 28 }}
                className="w-5 h-5 bg-primary rounded-full shadow-lg shadow-primary/30"
              />
            </button>
            <span className={cn("text-sm font-bold transition-colors", billingCycle === "yearly" ? "text-white" : "text-slate-500")}>
              Yearly <span className="text-[10px] text-primary font-black bg-primary/10 px-2 py-0.5 rounded-full ml-1 border border-primary/20 uppercase">Save 20%</span>
            </span>
          </div>
        </div>

        {/* Premium Section */}
        <div className="mb-32">
          <div className="flex items-center gap-4 mb-10">
             <div className="h-px flex-1 bg-gradient-to-r from-transparent to-slate-800" />
             <h3 className="text-xl font-orbitron font-bold text-white uppercase tracking-[0.2em] px-4 flex items-center gap-2">
               <Star className="w-5 h-5 text-primary" />
               Premium <span className="text-primary">Series</span>
             </h3>
             <div className="h-px flex-1 bg-gradient-to-l from-transparent to-slate-800" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {premiumPlans.map((plan, index) => (
              <PlanCard key={plan.name} plan={plan} index={index} category="premium" />
            ))}
          </div>
        </div>

        {/* Budget Section */}
        <div>
          <div className="flex items-center gap-4 mb-10">
             <div className="h-px flex-1 bg-gradient-to-r from-transparent to-slate-800" />
             <h3 className="text-xl font-orbitron font-bold text-white uppercase tracking-[0.2em] px-4 flex items-center gap-3">
               <MapPin className="w-5 h-5 text-primary" />
               Budget <span className="text-primary">Series</span> (India)
             </h3>
             <div className="h-px flex-1 bg-gradient-to-l from-transparent to-slate-800" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {budgetPlans.map((plan, index) => (
              <PlanCard key={plan.name} plan={plan} index={index} category="budget" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PlanCard({ plan, index, category }: { plan: any, index: number, category: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={cn(
        "relative glass rounded-3xl p-8 border transition-all duration-300 flex flex-col group",
        plan.highlight 
          ? "border-primary border-glow scale-[1.02] z-10 bg-primary/5 shadow-2xl shadow-primary/5" 
          : "border-slate-800 hover:border-slate-700"
      )}
    >
      {plan.highlight && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-slate-900 text-[10px] font-black uppercase px-4 py-1 rounded-full tracking-widest shadow-lg shadow-primary/30">
          {category === "budget" ? "Best Deal" : "Most Popular"}
        </div>
      )}

      <div className="flex items-center gap-3 mb-6">
        <div className={cn(
          "p-3 rounded-2xl transition-all duration-300", 
          plan.highlight ? "bg-primary group-hover:scale-110" : "bg-slate-800 group-hover:bg-slate-700"
        )}>
          <plan.icon className={cn("w-6 h-6", plan.highlight ? "text-slate-900" : "text-primary")} />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-orbitron font-bold text-white tracking-tight">{plan.name}</h3>
            {category === "budget" && (
              <span className="text-[10px] bg-white/10 text-slate-300 px-2 py-0.5 rounded-md border border-white/5 uppercase font-bold flex items-center gap-1">
                <MapPin className="w-2.5 h-2.5" /> India
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="mb-8">
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-black text-white">
            {category === "premium" ? `$${plan.price}` : `₹${plan.inr}`}
          </span>
          <span className="text-slate-500 text-sm">/mo</span>
        </div>
        <p className="text-slate-400 text-sm mt-2 font-medium leading-relaxed">{plan.description}</p>
      </div>

      <div className="space-y-4 mb-10 flex-1">
        {plan.features.map((feature: string) => (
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
          "w-full py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 group-hover:scale-[1.02]",
          plan.highlight 
            ? "bg-primary text-slate-900 border-glow" 
            : "bg-slate-800 text-white hover:bg-slate-700 border border-slate-700"
        )}
        onClick={() => {
          if (category === "budget") {
            window.open("https://discord.gg/shadownode", "_blank");
          } else {
            window.location.href = `/checkout?plan=${plan.name.toLowerCase()}`;
          }
        }}
      >
        {category === "budget" ? "Open Ticket" : "Deploy Now"}
      </button>
    </motion.div>
  );
}



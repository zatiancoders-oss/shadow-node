"use client";

import { motion } from "framer-motion";
import { Check, Zap, Server, Shield, MapPin, Star, Cpu } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const plansData = {
  minecraft: {
    AMD: [
      {
        name: "Ryzen Starter",
        price: "Soon",
        inr: "Soon",
        description: "AMD Ryzen™ Powered performance.",
        features: ["4GB DDR4 RAM", "2 vCPU Cores", "40GB NVMe SSD", "India Location", "Coming Soon"],
        highlight: false,
        icon: Zap,
        isSoon: true,
      },
      {
        name: "Ryzen Pro",
        price: "Soon",
        inr: "Soon",
        description: "Elite Ryzen™ processing power.",
        features: ["8GB DDR4 RAM", "4 vCPU Cores", "80GB NVMe SSD", "India Location", "Coming Soon"],
        highlight: true,
        icon: Shield,
        isSoon: true,
      },
    ],
    Intel: [
      {
        name: "Dirt",
        price: "0.50",
        inr: "40",
        description: "Intel® Xeon® Basic entry-level.",
        features: ["2GB DDR4 RAM", "1 vCPU Core", "20GB NVMe SSD", "India Location", "Pterodactyl Panel"],
        highlight: false,
        icon: Zap,
      },
      {
        name: "Stone",
        price: "1.00",
        inr: "80",
        description: "Intel® Xeon® Standard budget.",
        features: ["4GB DDR4 RAM", "2 vCPU Cores", "40GB NVMe SSD", "India Location", "Instant Setup"],
        highlight: false,
        icon: Server,
      },
      {
        name: "Iron",
        price: "1.50",
        inr: "120",
        description: "Intel® Xeon® Balanced power.",
        features: ["6GB DDR4 RAM", "3 vCPU Cores", "60GB NVMe SSD", "India Location", "DDoS Protected"],
        highlight: true,
        icon: Shield,
      },
    ]
  },
  vps: {
    AMD: [
       {
        name: "EPYC Start",
        price: "Soon",
        inr: "Soon",
        description: "AMD EPYC™ Cloud performance.",
        features: ["4GB RAM", "2 vCore", "50GB SSD", "Full Root Access", "Coming Soon"],
        highlight: false,
        icon: Server,
        isSoon: true,
      }
    ],
    Intel: [
      {
        name: "Cloud-1",
        price: "5.00",
        inr: "400",
        description: "Intel® Scalable Cloud.",
        features: ["4GB RAM", "2 vCore", "40GB NVMe", "Full Root Access", "99.9% Uptime"],
        highlight: false,
        icon: Zap,
      },
      {
        name: "Cloud-2",
        price: "10.00",
        inr: "800",
        description: "High Performance Cloud.",
        features: ["8GB RAM", "4 vCore", "80GB NVMe", "Full Root Access", "DDoS Protected"],
        highlight: true,
        icon: Shield,
      }
    ]
  }
};

export default function Pricing() {
  const [category, setCategory] = useState<"minecraft" | "vps">("minecraft");
  const [processor, setProcessor] = useState<"AMD" | "Intel">("Intel");

  const currentPlans = (plansData as any)[category][processor];

  return (
    <section id="pricing" className="py-24 px-6 bg-slate-900/40 relative overflow-hidden">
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
            Select Your <span className="text-primary text-glow">Power</span>
          </motion.h2>
          
          {/* Main Category Toggles */}
          <div className="flex flex-wrap justify-center gap-4 mt-8 mb-12">
            <button 
              onClick={() => setCategory("minecraft")}
              className={cn(
                "px-8 py-3 rounded-xl font-bold transition-all border",
                category === "minecraft" ? "bg-primary text-slate-900 border-primary" : "bg-slate-800 text-white border-slate-700 hover:border-slate-500"
              )}
            >
              Minecraft Hosting
            </button>
            <button 
              onClick={() => setCategory("vps")}
              className={cn(
                "px-8 py-3 rounded-xl font-bold transition-all border",
                category === "vps" ? "bg-primary text-slate-900 border-primary" : "bg-slate-800 text-white border-slate-700 hover:border-slate-500"
              )}
            >
              VPS Hosting
            </button>
          </div>

          {/* Processor Toggles */}
          <div className="flex items-center justify-center gap-4 mb-20">
            <div className="bg-slate-800/50 p-1.5 rounded-2xl border border-slate-700 inline-flex">
              <button 
                onClick={() => setProcessor("Intel")}
                className={cn(
                  "px-6 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2",
                  processor === "Intel" ? "bg-blue-500 text-white shadow-lg" : "text-slate-400 hover:text-white"
                )}
              >
                <Cpu className="w-4 h-4" /> Intel®
              </button>
              <button 
                onClick={() => setProcessor("AMD")}
                className={cn(
                  "px-6 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2",
                  processor === "AMD" ? "bg-orange-500 text-white shadow-lg" : "text-slate-400 hover:text-white"
                )}
              >
                <Cpu className="w-4 h-4" /> AMD®
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentPlans.map((plan: any, index: number) => (
            <PlanCard key={plan.name} plan={plan} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PlanCard({ plan, index }: { plan: any, index: number }) {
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
      {plan.isSoon && (
        <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px] z-20 flex items-center justify-center rounded-3xl overflow-hidden">
          <div className="bg-primary text-slate-900 px-6 py-2 rounded-full font-black uppercase tracking-[0.2em] shadow-2xl rotate-[-12deg] border-2 border-white/20">
            Coming Soon
          </div>
        </div>
      )}

      {plan.highlight && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-slate-900 text-[10px] font-black uppercase px-4 py-1 rounded-full tracking-widest shadow-lg shadow-primary/30">
          Most Popular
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
          <h3 className="text-2xl font-orbitron font-bold text-white tracking-tight">{plan.name}</h3>
        </div>
      </div>

      <div className="mb-8">
        <div className="flex items-baseline gap-1">
           <span className="text-4xl font-black text-white">
            {plan.isSoon ? "TBA" : `₹${plan.inr}`}
          </span>
          {!plan.isSoon && <span className="text-slate-500 text-sm">/mo</span>}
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
        disabled={plan.isSoon}
        className={cn(
          "w-full py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 group-hover:scale-[1.02]",
          plan.highlight 
            ? "bg-primary text-slate-900 border-glow" 
            : "bg-slate-800 text-white hover:bg-slate-700 border border-slate-700",
          plan.isSoon && "opacity-50 grayscale"
        )}
        onClick={() => {
          if (!plan.isSoon) {
            window.location.href = `/checkout?plan=${plan.name.toLowerCase().replace(" ", "-")}`;
          }
        }}
      >
        {plan.isSoon ? "Not Available" : "Deploy Now"}
      </button>
    </motion.div>
  );
}

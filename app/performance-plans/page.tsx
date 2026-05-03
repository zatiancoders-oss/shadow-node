import React from "react";
import Navbar from "@/components/Navbar";
import { Cpu, HardDrive, Server, Shield, CheckCircle2, Database, Zap, MapPin, Rocket, Star } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const premiumPlans = [
  {
    name: "Premium Dirt Plan",
    price: "₹60",
    cpu: "100%",
    ram: "2GB",
    storage: "10GB SSD",
    color: "border-orange-900/50 hover:border-orange-800",
    glow: "group-hover:shadow-[0_0_30px_rgba(124,45,18,0.3)]",
    badge: "text-amber-400 bg-amber-950/50",
  },
  {
    name: "Premium Stone Plan",
    price: "₹120",
    cpu: "200%",
    ram: "4GB",
    storage: "20GB SSD",
    color: "border-gray-600/50 hover:border-gray-500",
    glow: "group-hover:shadow-[0_0_30px_rgba(75,85,99,0.3)]",
    badge: "text-amber-400 bg-amber-950/50",
  },
  {
    name: "Premium Iron Plan",
    price: "₹240",
    cpu: "300%",
    ram: "8GB",
    storage: "30GB SSD",
    color: "border-slate-300/50 hover:border-slate-200",
    glow: "group-hover:shadow-[0_0_30px_rgba(203,213,225,0.3)]",
    badge: "text-amber-400 bg-amber-950/50",
  },
  {
    name: "Premium Redstone Plan",
    price: "₹480",
    cpu: "400%",
    ram: "16GB",
    storage: "40GB SSD",
    color: "border-red-500/50 hover:border-red-400",
    glow: "group-hover:shadow-[0_0_30px_rgba(239,68,68,0.3)]",
    badge: "text-amber-400 bg-amber-950/50",
  },
  {
    name: "Premium Gold Plan",
    price: "₹960",
    cpu: "450%",
    ram: "32GB",
    storage: "40GB SSD",
    color: "border-yellow-500/50 hover:border-yellow-400",
    glow: "group-hover:shadow-[0_0_30px_rgba(234,179,8,0.3)]",
    badge: "text-amber-400 bg-amber-950/50",
  },
  {
    name: "Premium Emerald Plan",
    price: "₹1440",
    cpu: "500%",
    ram: "48GB",
    storage: "50GB SSD",
    color: "border-emerald-500/50 hover:border-emerald-400",
    glow: "group-hover:shadow-[0_0_30px_rgba(16,185,129,0.3)]",
    badge: "text-amber-400 bg-amber-950/50",
  },
  {
    name: "Premium Netherite Plan",
    price: "₹1920",
    cpu: "700%",
    ram: "64GB",
    storage: "60GB SSD",
    color: "border-purple-600/50 hover:border-purple-500",
    glow: "group-hover:shadow-[0_0_30px_rgba(147,51,234,0.3)]",
    badge: "text-amber-400 bg-amber-950/50",
    popular: true,
  },
];

export default function PerformancePlansPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-amber-500/30 selection:text-white pb-24">
      <Navbar />

      <main className="pt-32 px-6 relative overflow-hidden max-w-7xl mx-auto">
        {/* Background Effects */}
        <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-amber-500/10 blur-[120px] rounded-full pointer-events-none opacity-50 z-0" />
        <div className="fixed bottom-0 right-0 w-[800px] h-[600px] bg-orange-600/10 blur-[120px] rounded-full pointer-events-none opacity-30 z-0" />

        <div className="text-center mb-16 space-y-4 relative z-10">
          <h1 className="text-4xl md:text-6xl font-orbitron font-bold text-white tracking-tight">
            Premium <span className="text-amber-500">Performance</span> Plans
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto">
            Our most powerful servers powered by AMD EPYC processors. Designed for extreme performance.
          </p>
        </div>

        <div className="relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
            {premiumPlans.map((plan) => (
              <div
                key={plan.name}
                className={cn(
                  "relative group rounded-2xl border bg-slate-900/60 backdrop-blur-sm p-6 transition-all duration-300 hover:bg-slate-800/80",
                  plan.color,
                  plan.glow,
                  plan.popular ? "xl:scale-105 xl:-translate-y-2 border-amber-500/50 shadow-[0_0_30px_rgba(245,158,11,0.2)]" : ""
                )}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full text-xs font-bold text-white shadow-lg whitespace-nowrap flex items-center gap-1">
                    <Rocket className="w-3 h-3" /> Most Powerful
                  </div>
                )}
                
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-white font-orbitron">{plan.name}</h3>
                  <span className={cn("px-2 py-1 text-xs font-bold rounded-md uppercase tracking-wider", plan.badge)}>
                    Premium
                  </span>
                </div>

                <div className="mb-6 flex items-baseline gap-1">
                  <span className="text-4xl font-black text-white">{plan.price}</span>
                  <span className="text-slate-400 font-medium">/month</span>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3 text-slate-300">
                    <Cpu className="w-5 h-5 text-amber-400" />
                    <span className="font-medium">CPU: <span className="text-white">{plan.cpu}</span></span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-300">
                    <Server className="w-5 h-5 text-amber-400" />
                    <span className="font-medium">RAM: <span className="text-white">{plan.ram}</span></span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-300">
                    <HardDrive className="w-5 h-5 text-amber-400" />
                    <span className="font-medium">Storage: <span className="text-white">{plan.storage}</span></span>
                  </div>
                </div>

                <Link href="https://discord.gg/txnZpcmSJC" target="_blank" rel="noopener noreferrer">
                  <button className="w-full py-3 rounded-xl bg-slate-800/50 hover:bg-amber-500 text-white font-bold transition-all border border-slate-700 hover:border-amber-400 group-hover:bg-amber-500 group-hover:text-slate-900 group-hover:border-amber-400 flex items-center justify-center gap-2">
                    <Zap className="w-4 h-4" />
                    Order Premium
                  </button>
                </Link>
              </div>
            ))}
          </div>

          {/* Premium Specs & Features Section */}
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-slate-900/60 border border-amber-500/20 rounded-3xl p-8 backdrop-blur-sm relative overflow-hidden group hover:border-amber-500/50 transition-colors">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <Server className="w-32 h-32 text-amber-500" />
              </div>
              <h2 className="text-2xl font-orbitron font-bold text-white mb-6 flex items-center gap-3">
                <Zap className="w-6 h-6 text-amber-400" />
                Premium Node Specs
              </h2>
              <ul className="space-y-5 relative z-10">
                <li className="flex items-start gap-4">
                  <div className="p-2 bg-slate-800 rounded-lg text-amber-400">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">Processors</h4>
                    <p className="text-slate-400">AMD EPYC 9V45</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="p-2 bg-slate-800 rounded-lg text-orange-400">
                    <Server className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">Memory</h4>
                    <p className="text-slate-400">64GB DDR5 6400MT/s</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="p-2 bg-slate-800 rounded-lg text-yellow-400">
                    <HardDrive className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">Storage</h4>
                    <p className="text-slate-400">4 × 1 TB NVMe SSD DRIVE</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-slate-900/60 border border-amber-500/20 rounded-3xl p-8 backdrop-blur-sm relative overflow-hidden group hover:border-amber-500/50 transition-colors">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <Shield className="w-32 h-32 text-amber-500" />
              </div>
              <h2 className="text-2xl font-orbitron font-bold text-white mb-6 flex items-center gap-3">
                <Shield className="w-6 h-6 text-amber-400" />
                Premium Features
              </h2>
              <ul className="space-y-5 relative z-10">
                <li className="flex items-center gap-4">
                  <div className="p-2 bg-amber-500/10 rounded-lg text-amber-400">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-white font-medium">100% Uptime Guarantee</p>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <div className="p-2 bg-red-500/10 rounded-lg text-red-400">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Enterprise Advanced DDoS Protection</p>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                    <Database className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-white font-medium">No Data Loss Guarantee</p>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <div className="p-2 bg-orange-500/10 rounded-lg text-orange-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Location: 🇩🇪 Germany</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 text-center relative z-10">
          <p className="text-slate-400 text-lg mb-6">Ready to elevate your server?</p>
          <Link href="https://discord.gg/txnZpcmSJC" target="_blank" rel="noopener noreferrer">
            <button className="px-10 py-5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-900 font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(245,158,11,0.4)] hover:shadow-[0_0_30px_rgba(245,158,11,0.6)] text-xl flex items-center gap-3 mx-auto">
              <Rocket className="w-6 h-6" />
              Open a Ticket to Buy Now
            </button>
          </Link>
        </div>
      </main>
    </div>
  );
}

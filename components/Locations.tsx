"use client";

import { motion } from "framer-motion";
import { MapPin, Signal } from "lucide-react";

const locations = [
  { region: "Mumbai, India", latency: "10-30ms", status: "Operational", flag: "🇮🇳" },
  { region: "Singapore", latency: "40-60ms", status: "Operational", flag: "🇸🇬" },
  { region: "Frankfurt, Germany", latency: "120-150ms", status: "Operational", flag: "🇩🇪" },
  { region: "London, UK", latency: "130-160ms", status: "Operational", flag: "🇬🇧" },
  { region: "New York, USA", latency: "180-220ms", status: "Operational", flag: "🇺🇸" },
  { region: "Tokyo, Japan", latency: "80-110ms", status: "Operational", flag: "🇯🇵" },
];

export default function Locations() {
  return (
    <section id="locations" className="py-24 px-6 relative overflow-hidden bg-slate-950/50">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-orbitron font-bold mb-4 uppercase tracking-tight">
            Global <span className="text-primary">Network</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Our strategically located data centers ensure low latency and high availability for players worldwide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {locations.map((loc, index) => (
            <motion.div
              key={loc.region}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-6 rounded-2xl border border-slate-800 hover:border-primary/30 transition-all group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{loc.flag}</span>
                  <h3 className="text-lg font-bold text-white">{loc.region}</h3>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-green-500/10 border border-green-500/20">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[10px] text-green-500 font-bold uppercase tracking-widest">{loc.status}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between pt-4 border-t border-slate-800/50">
                <div className="flex items-center gap-2 text-slate-400">
                  <Signal className="w-4 h-4 text-primary" />
                  <span className="text-sm">Latency</span>
                </div>
                <span className="text-white font-mono font-bold">{loc.latency}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

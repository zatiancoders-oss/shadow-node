"use client";

import { motion } from "framer-motion";

const stats = [
  { label: "Active Servers", value: "2,500+" },
  { label: "Happy Clients", value: "1,200+" },
  { label: "Global Nodes", value: "15" },
  { label: "Uptime SLA", value: "99.9%" },
];

export default function Stats() {
  return (
    <section className="py-20 px-6 bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center group"
            >
              <h3 className="text-4xl md:text-5xl font-orbitron font-black text-white mb-2 group-hover:text-primary transition-colors text-glow-sm">
                {stat.value}
              </h3>
              <p className="text-slate-400 font-medium tracking-widest uppercase text-xs">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

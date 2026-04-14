"use client";

import { motion } from "framer-motion";
import { Shield, Zap, Globe, Cpu, Clock, Headphones } from "lucide-react";

const features = [
  {
    title: "Extreme Performance",
    description: "Powered by latest Ryzen 9 and Intel Core processors for zero lag gameplay.",
    icon: Cpu,
  },
  {
    title: "DDoS Protection",
    description: "Advanced L3/L4 & L7 DDoS protection keep your server online 24/7.",
    icon: Shield,
  },
  {
    title: "Instant Provisioning",
    description: "Your server is ready to use the moment you complete your payment.",
    icon: Zap,
  },
  {
    title: "Global Low Ping",
    description: "Multiple locations worldwide including India, USA, and Europe.",
    icon: Globe,
  },
  {
    title: "99.9% Uptime",
    description: "We guarantee high availability so your community is never disappointed.",
    icon: Clock,
  },
  {
    title: "24/7 Expert Support",
    description: "Our team of hosting experts is always available to help you out.",
    icon: Headphones,
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-orbitron font-bold mb-4 uppercase"
          >
            Why Choose <span className="text-primary text-glow">ShadowNode</span>
          </motion.h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            We don't just host servers; we provide an ecosystem for your growth and performance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-8 rounded-3xl border border-slate-800 hover:border-primary/30 transition-all group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-slate-900 transition-all">
                <feature.icon className="w-6 h-6 text-primary group-hover:text-inherit" />
              </div>
              <h3 className="text-xl font-orbitron font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

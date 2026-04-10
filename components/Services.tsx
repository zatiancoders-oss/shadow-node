"use client";

import { motion } from "framer-motion";
import { Gamepad2, Globe, Bot, ShieldCheck, Cpu, HardDrive } from "lucide-react";

const services = [
  {
    title: "Minecraft Hosting",
    description: "High-performance nodes with Ryzen 9 processors and NVMe storage for a lag-free experience.",
    icon: Gamepad2,
    color: "text-green-400",
    bg: "bg-green-400/10",
  },
  {
    title: "Discord Bot Hosting",
    description: "Keep your bots online 24/7 with our dedicated resources and easy management panel.",
    icon: Bot,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
  {
    title: "Web Hosting",
    description: "Lightning-fast website hosting with free SSL, auto-backups, and One-Click WordPress install.",
    icon: Globe,
    color: "text-purple-400",
    bg: "bg-purple-400/10",
  },
];

const features = [
  {
    title: "DDoS Protection",
    description: "Advanced mitigation layers to keep your services online during attacks.",
    icon: ShieldCheck,
  },
  {
    title: "Pure NVMe Storage",
    description: "We use only the fastest NVMe SSDs for maximum I/O performance.",
    icon: HardDrive,
  },
  {
    title: "High-End CPUs",
    description: "Powered by the latest AMD Ryzen™ and Intel® Core™ processors.",
    icon: Cpu,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-orbitron font-bold mb-4"
          >
            OUR <span className="text-primary">SERVICES</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 max-w-2xl mx-auto"
          >
            We provide a wide range of hosting solutions tailored to your needs, 
            ensuring maximum performance and reliability for your digital projects.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-8 rounded-2xl border border-slate-800 hover:border-primary/50 transition-all group"
            >
              <div className={`w-14 h-14 ${service.bg} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon className={`w-8 h-8 ${service.color}`} />
              </div>
              <h3 className="text-xl font-orbitron font-bold mb-4 text-white">{service.title}</h3>
              <p className="text-slate-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-12 border-t border-slate-800/50">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="flex items-start gap-4"
            >
              <div className="mt-1 bg-primary/20 p-2 rounded-lg">
                <feature.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-white mb-1">{feature.title}</h4>
                <p className="text-sm text-slate-500">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

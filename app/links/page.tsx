"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { ExternalLink, LayoutDashboard, Monitor, Zap, Server, ShieldCheck } from "lucide-react";

const links = [
  {
    title: "Free Panel",
    url: "https://panel.shadownode.fun",
    description: "Manage your free game servers and deployments.",
    icon: <LayoutDashboard className="w-8 h-8 text-primary" />,
    color: "from-blue-500/20 to-cyan-500/20",
    borderColor: "border-blue-500/30",
  },
  {
    title: "Free Dash",
    url: "https://client.shadownode.fun",
    description: "Access your client dashboard for resource overview.",
    icon: <Monitor className="w-8 h-8 text-primary" />,
    color: "from-purple-500/20 to-pink-500/20",
    borderColor: "border-purple-500/30",
  },
  {
    title: "Paid Panel",
    url: "https://paid.shadownode.fun",
    description: "Premium hosting control panel for paid services.",
    icon: <Zap className="w-8 h-8 text-yellow-500" />,
    color: "from-yellow-500/20 to-orange-500/20",
    borderColor: "border-yellow-500/30",
  },
  {
    title: "VPS Panel",
    url: "https://vps.shadownode.fun",
    description: "Dedicated VPS management and cloud control.",
    icon: <Server className="w-8 h-8 text-green-500" />,
    color: "from-green-500/20 to-emerald-500/20",
    borderColor: "border-green-500/30",
  },
];

export default function LinksPage() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/30 relative overflow-hidden">
      <Navbar />
      
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] -z-10 animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6 inline-block">
              <ShieldCheck className="w-4 h-4 inline mr-2" />
              Official Links
            </span>
            <h1 className="text-4xl md:text-5xl font-orbitron font-bold text-white mb-6">
              ShadowNode <span className="text-gradient">Ecosystem</span>
            </h1>
            <p className="text-slate-400 text-lg">
              Quick access to all our official panels and management dashboards.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {links.map((link, index) => (
            <motion.a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`group flex items-center p-6 rounded-3xl bg-slate-900/50 border ${link.borderColor} hover:bg-slate-800/80 transition-all duration-300 backdrop-blur-xl relative overflow-hidden`}
            >
              {/* Card Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${link.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              
              <div className="relative z-10 flex items-center w-full">
                <div className="w-16 h-16 rounded-2xl bg-black/40 flex items-center justify-center border border-white/5 mr-6 shrink-0 group-hover:scale-110 transition-transform duration-300">
                  {link.icon}
                </div>
                
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-1 flex items-center">
                    {link.title}
                    <ExternalLink className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-all text-slate-400" />
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {link.description}
                  </p>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-20 text-center"
        >
          <p className="text-slate-500 text-sm">
            Need help? Contact our support team on <a href="https://discord.gg/txnZpcmSJC" target="_blank" className="text-primary hover:underline">Discord</a>.
          </p>
        </motion.div>
      </div>
    </main>
  );
}

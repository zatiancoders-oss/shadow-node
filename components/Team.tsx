"use client";

import { motion } from "framer-motion";
import { User, Shield, Star, Globe } from "lucide-react";

const team = [
  {
    name: "Kiro",
    role: "Trustee Founder",
    description: "Trustee of ShadowNode and core management.",
    image: "/kiro.jpg", // Placeholder if not found
    icon: Shield,
    color: "blue",
    side: "left"
  },
  {
    name: "Mayank",
    role: "Main Founder",
    description: "Main Founder of ShadowNode. Founder of our Discord community.",
    image: "/mayank.jpg",
    icon: Star,
    color: "gold",
    side: "center"
  },
  {
    name: "Aditya Shree",
    role: "Core Founder",
    description: "Core Founder focusing on development and infrastructure.",
    image: "/aditya.jpg",
    icon: Globe,
    color: "emerald",
    side: "right"
  }
];

export default function Team() {
  return (
    <section id="team" className="py-24 px-6 bg-slate-900/20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-6"
          >
            <User className="w-3 h-3" />
            Our Leadership
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-orbitron font-bold mb-4 uppercase"
          >
            The <span className="text-primary text-glow">Founders</span>
          </motion.h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Meet the visionaries behind ShadowNode.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Kiro - Left */}
          <TeamCard member={team[0]} index={0} />
          
          {/* Mayank - Center (Higher) */}
          <div className="md:-translate-y-8">
            <TeamCard member={team[1]} index={1} highlight={true} />
          </div>
          
          {/* Aditya - Right */}
          <TeamCard member={team[2]} index={2} />
        </div>
      </div>
    </section>
  );
}

function TeamCard({ member, index, highlight = false }: { member: any, index: number, highlight?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className={`relative group p-8 rounded-3xl border transition-all duration-500 overflow-hidden ${
        highlight 
          ? "bg-primary/5 border-primary border-glow scale-105 z-10" 
          : "bg-slate-900/40 border-slate-800 hover:border-slate-700"
      }`}
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-primary/10 transition-all" />
      
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className={`w-24 h-24 rounded-2xl mb-6 relative group-hover:scale-110 transition-transform duration-500 flex items-center justify-center p-1 ${
          highlight ? "bg-primary/20" : "bg-slate-800"
        }`}>
          <div className="w-full h-full rounded-xl bg-slate-800 flex items-center justify-center border border-white/5 overflow-hidden">
             {/* Placeholder for Profile Picture */}
             <member.icon className={`w-10 h-10 ${highlight ? "text-primary" : "text-slate-500"}`} />
          </div>
          {highlight && (
            <div className="absolute -top-2 -right-2 bg-primary text-slate-900 p-1.5 rounded-lg shadow-lg">
              <Star className="w-4 h-4 fill-current" />
            </div>
          )}
        </div>

        <h3 className={`text-2xl font-orbitron font-bold mb-1 ${highlight ? "text-white" : "text-slate-200"}`}>
          {member.name}
        </h3>
        <p className="text-primary text-xs font-black uppercase tracking-widest mb-4">
          {member.role}
        </p>
        <p className="text-slate-400 text-sm leading-relaxed mb-6">
          {member.description}
        </p>
        
        <div className="flex gap-4">
          {/* Social icons could go here */}
        </div>
      </div>
    </motion.div>
  );
}

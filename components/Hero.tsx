"use client";

import { motion } from "framer-motion";
import { ChevronRight, Play, Server, Shield, Zap } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <div className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] animate-pulse delay-700" />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-6">
            <Zap className="w-3 h-3" /> Next-Gen Hosting Infrastructure
          </div>
          
          <h1 className="text-5xl md:text-7xl font-orbitron font-black leading-tight mb-6">
            ELEVATE YOUR <br />
            <span className="text-primary text-glow">DIGITAL WORLD</span>
          </h1>
          
          <p className="text-lg text-slate-400 max-w-lg mb-10 leading-relaxed">
            Unleash peak performance with our enterprise-grade game servers and 
            cloud VPS hosting. Instant setup, 99.9% uptime, and DDoS 
            protection tailored for the modern gamer.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Link
              href="/register"
              className="group flex items-center gap-2 px-8 py-4 bg-primary hover:bg-primary-dark text-slate-900 font-bold rounded-xl transition-all border-glow"
            >
              Get Started Now
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="#features"
              className="flex items-center gap-2 px-8 py-4 bg-slate-800/50 hover:bg-slate-800 text-white font-bold rounded-xl transition-all border border-slate-700"
            >
              <Play className="w-4 h-4 fill-white" />
              Watch Demo
            </Link>
          </div>

          {/* Stats/Badges */}
          <div className="mt-12 flex flex-wrap gap-8 items-center border-t border-slate-800 pt-8">
            <div className="flex items-center gap-3">
              <Shield className="text-primary w-5 h-5" />
              <div>
                <div className="text-white font-bold text-sm">Anti-DDoS</div>
                <div className="text-slate-500 text-xs">Included for free</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Zap className="text-primary w-5 h-5" />
              <div>
                <div className="text-white font-bold text-sm">Instant Setup</div>
                <div className="text-slate-500 text-xs">Ready in &lt; 60s</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Server className="text-primary w-5 h-5" />
              <div>
                <div className="text-white font-bold text-sm">NVMe Storage</div>
                <div className="text-slate-500 text-xs">Fastest IO speed</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Visual Content / Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 glass rounded-2xl p-4 border-glow">
            <div className="bg-slate-900 rounded-xl overflow-hidden aspect-video border border-slate-800 relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-secondary/20 group-hover:opacity-100 transition-opacity" />
              {/* Simulated Terminal / UI */}
              <div className="p-6 font-mono text-sm text-primary/80">
                <div className="flex gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                  <div className="w-3 h-3 rounded-full bg-green-500/50" />
                </div>
                <div>$ shadownode deploy --service minecraft</div>
                <div className="text-slate-500 mt-2">[INFO] Initializing node in Frankfurt...</div>
                <div className="text-slate-500">[INFO] Allocating 8GB DDR4 RAM...</div>
                <div className="text-slate-500">[INFO] Attaching NVMe Disk...</div>
                <div className="text-green-400 mt-4">✓ Server successfully deployed!</div>
                <div className="text-white mt-2">IP: 142.25.122.90:25565</div>
              </div>
            </div>
          </div>
          
          {/* Decorative floating cards */}
          <div className="absolute -top-6 -right-6 glass p-4 rounded-xl border-primary/30 animate-bounce transition-all duration-[3000ms]">
            <div className="text-[10px] text-slate-500 uppercase font-bold mb-1">Status</div>
            <div className="flex items-center gap-2 text-green-400 font-bold">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Online
            </div>
          </div>
          
          <div className="absolute -bottom-10 -left-10 glass p-5 rounded-xl border-secondary/30 hidden md:block">
            <div className="text-xs text-slate-400 mb-2">Network Latency</div>
            <div className="flex items-end gap-1 h-12">
              <div className="w-2 h-4 bg-primary/40 rounded-t" />
              <div className="w-2 h-8 bg-primary/60 rounded-t" />
              <div className="w-2 h-10 bg-primary/80 rounded-t" />
              <div className="w-2 h-6 bg-primary/50 rounded-t" />
              <div className="w-2 h-12 bg-primary rounded-t" />
            </div>
            <div className="text-primary font-bold mt-2">12ms avg.</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

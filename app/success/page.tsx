"use client";

import Navbar from "@/components/Navbar";
import { CheckCircle, ExternalLink, Mail, Clock } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-32 pb-20 px-6 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mb-8 border border-primary/30"
        >
          <CheckCircle className="text-primary w-12 h-12" />
        </motion.div>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-4xl md:text-6xl font-orbitron font-black text-white mb-6 uppercase"
        >
          Payment <span className="text-primary text-glow">Successful</span>
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-slate-400 max-w-xl text-lg mb-10"
        >
          Your server is currently being provisioned on the Pterodactyl Panel. 
          You will receive an email with your credentials shortly.
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl w-full mb-12"
        >
          <div className="glass p-6 rounded-2xl border border-slate-800 flex flex-col items-center">
            <Clock className="text-primary w-6 h-6 mb-3" />
            <h3 className="text-white font-bold mb-1">Status</h3>
            <p className="text-slate-500 text-sm italic">Deploying...</p>
          </div>
          <div className="glass p-6 rounded-2xl border border-slate-800 flex flex-col items-center">
            <Mail className="text-primary w-6 h-6 mb-3" />
            <h3 className="text-white font-bold mb-1">Email</h3>
            <p className="text-slate-500 text-sm">Check your inbox</p>
          </div>
          <div className="glass p-6 rounded-2xl border border-slate-800 flex flex-col items-center">
            <ExternalLink className="text-primary w-6 h-6 mb-3" />
            <h3 className="text-white font-bold mb-1">Panel</h3>
            <p className="text-slate-500 text-sm">Access your server</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap gap-4"
        >
          <Link
            href="/dashboard"
            className="px-8 py-4 bg-primary hover:bg-primary-dark text-slate-900 font-bold rounded-xl transition-all border-glow"
          >
            Go to Client Area
          </Link>
          <Link
            href="/"
            className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition-all border border-slate-700"
          >
            Back to Home
          </Link>
        </motion.div>
      </div>
    </main>
  );
}

"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Alex Rivera",
    role: "Minecraft Server Owner",
    content: "The latency in India is unbelievable. Finally, a host that actually delivers on its promises for the Asian market.",
    rating: 5,
  },
  {
    name: "Sarah Chen",
    role: "Community Mod",
    content: "Instant setup was actually instant. Within 30 seconds, my server was live and my friends were playing. Support is 10/10.",
    rating: 5,
  },
  {
    name: "Marcus Thorne",
    role: "Bot Developer",
    content: "Been hosting my Discord bots here for months. Zero downtime and the panel is super intuitive.",
    rating: 4,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
             <h2 className="text-3xl md:text-5xl font-orbitron font-bold mb-4 uppercase tracking-tight">
              Trusted by <span className="text-primary">Thousands</span>
            </h2>
            <p className="text-slate-400 max-w-xl">
              Don't just take our word for it. Here's what our community has to say about the ShadowNode experience.
            </p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800">
             <div className="flex items-center -space-x-2">
                {[1,2,3,4].map(i => <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-800" />)}
             </div>
             <div className="text-xs font-bold text-slate-300 ml-2">4.9/5 Average Rating</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-8 rounded-3xl border border-slate-800 flex flex-col items-start relative overflow-hidden"
            >
              <Quote className="absolute top-6 right-8 w-12 h-12 text-primary/5 -z-0" />
              
              <div className="flex items-center gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              <p className="text-slate-300 mb-8 italic relative z-10 leading-relaxed">
                "{t.content}"
              </p>

              <div className="mt-auto flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center font-bold text-primary">
                  {t.name[0]}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{t.name}</h4>
                  <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

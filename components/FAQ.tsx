"use client";

import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "How long does it take to setup my server?",
    answer: "Our systems are fully automated. Your server will be provisioned instantly as soon as your payment is confirmed.",
  },
  {
    question: "Where are your servers located?",
    answer: "We offer multiple locations worldwide including Mumbai (India), Singapore, New York (USA), and Frankfurt (Germany).",
  },
  {
    question: "Can I upgrade my plan later?",
    answer: "Yes! You can upgrade or downgrade your server resources at any time through our automated client portal without losing data.",
  },
  {
    question: "Do you offer DDoS protection?",
    answer: "Absolutely. All our plans come with advanced enterprise-grade DDoS protection to keep your server safe from attacks.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major Credit/Debit Cards, UPI (via Razorpay), PayPal, and various Cryptocurrencies.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 px-6 bg-slate-950/50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-orbitron font-bold mb-4 uppercase"
          >
            Got <span className="text-primary text-glow">Questions?</span>
          </motion.h2>
          <p className="text-slate-400">Everything you need to know about ShadowNode.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-2xl border border-slate-800 overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-white/5 transition-colors"
              >
                <span className="font-bold text-white pr-8">{faq.question}</span>
                {openIndex === index ? (
                  <Minus className="w-5 h-5 text-primary shrink-0" />
                ) : (
                  <Plus className="w-5 h-5 text-slate-500 shrink-0" />
                )}
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-6 text-slate-400 text-sm leading-relaxed animate-in fade-in slide-in-from-top-2">
                  {faq.answer}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

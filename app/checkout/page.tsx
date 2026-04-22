"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import Navbar from "@/components/Navbar";
import { CreditCard, Zap, CheckCircle2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

function CheckoutContent() {
  const searchParams = useSearchParams();
  const planName = searchParams.get("plan") || "starter";
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<"pay" | "success">("pay");
  const [transactionId, setTransactionId] = useState("");

  const plans = {
    // Premium plans removed. Budget plans are handled via Discord.
  };
  
  const planDetails = (plans as any)[planName] || { price: "N/A", ram: "N/A", cpu: "N/A", storage: "N/A" };

  const handleActivate = async () => {
    if (!transactionId) {
      alert("Please enter your Transaction ID / UTR");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch("/api/activate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          plan: planName,
          transactionId: transactionId,
          amount: parseFloat(planDetails.price.replace(/[^\d.]/g, ''))
        }),
      });
      const data = await response.json();
      if (data.success) {
        setStep("success");
      } else {
        alert(data.error || "Activation failed");
      }
    } catch (error) {
      console.error("Activation error:", error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (step === "success") {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-6 py-12">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass p-1 rounded-[40px] border border-primary/30 max-w-xl w-full"
        >
          <div className="bg-slate-900/80 rounded-[39px] p-8 md:p-12">
            <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle2 className="w-10 h-10 text-primary" />
            </div>
            
            <h2 className="text-3xl font-orbitron font-black mb-2 text-white">PAYMENT RECEIVED</h2>
            <p className="text-slate-400 mb-8">Your account has been credited successfully.</p>
            
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 text-left mb-10 font-mono">
              <div className="flex justify-between border-b border-white/5 pb-4 mb-4">
                <span className="text-slate-500 uppercase text-xs">Receipt No</span>
                <span className="text-white text-sm">#SN-{Math.floor(Math.random() * 1000000)}</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-4 mb-4">
                <span className="text-slate-500 uppercase text-xs">Plan</span>
                <span className="text-white text-sm uppercase">{planName} Hosting</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-4 mb-4">
                <span className="text-slate-500 uppercase text-xs">UTR ID</span>
                <span className="text-primary text-sm">{transactionId}</span>
              </div>
              <div className="flex justify-between pt-2">
                <span className="text-slate-500 uppercase text-xs">Status</span>
                <span className="bg-green-500/20 text-green-400 px-2 py-0.5 rounded text-[10px] font-bold">VERIFIED</span>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <button 
                onClick={() => window.print()}
                className="w-full py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-2xl border border-slate-700 font-orbitron text-sm uppercase tracking-widest"
              >
                Download Receipt
              </button>
              <button 
                onClick={() => window.location.href = "/dashboard"}
                className="w-full py-4 bg-primary text-slate-900 font-bold rounded-2xl border-glow font-orbitron text-sm uppercase tracking-widest"
              >
                Go to Dashboard
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: QR Code Section */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col items-center justify-center"
        >
          <div className="relative group">
            <div className="absolute -inset-4 bg-primary/20 rounded-[40px] blur-3xl group-hover:bg-primary/30 transition-all duration-500" />
            <div className="relative glass p-4 rounded-[40px] border border-slate-700 bg-white/5 backdrop-blur-3xl">
              <img 
                src="/qr-code.png" 
                alt="PhonePe QR Code" 
                className="w-[300px] h-auto rounded-[30px] shadow-2xl invert-[0.05]"
              />
              <div className="mt-6 text-center">
                <p className="text-slate-400 text-xs uppercase tracking-widest font-bold">Scanning for</p>
                <p className="text-2xl font-orbitron font-black text-white mt-1">{planDetails.price}</p>
              </div>
            </div>
          </div>
          
          <div className="mt-12 w-full max-w-sm">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <CreditCard className="text-primary w-5 h-5" />
              How to pay?
            </h3>
            <div className="space-y-4">
              {[
                "Open PhonePe or any UPI app",
                "Scan the QR code above",
                "Complete the payment of " + planDetails.price,
                "Wait 5-10 seconds after payment",
                "Enter Transaction ID & click Active Plan"
              ].map((step, i) => (
                <div key={i} className="flex gap-3 text-slate-400 text-sm">
                  <span className="text-primary font-bold">{i + 1}.</span>
                  {step}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right: Summary & Action */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col"
        >
          <h1 className="text-5xl font-orbitron font-black mb-6 uppercase leading-tight">
            ACTIVATE <br /> <span className="text-primary text-glow">YOUR PLAN</span>
          </h1>
          
          <div className="glass p-8 rounded-3xl border border-slate-800 mb-8 mt-4">
            <div className="flex justify-between items-center mb-6 pb-6 border-b border-slate-800">
              <div>
                <h3 className="text-white font-bold text-xl uppercase tracking-wider">{planName}</h3>
                <p className="text-slate-500 text-sm">Professional Hosting Service</p>
              </div>
              <span className="text-3xl font-black text-primary">{planDetails.price}</span>
            </div>

            {/* Transaction ID Input */}
            <div className="mb-8">
              <label className="text-slate-400 text-xs uppercase font-bold tracking-widest mb-3 block">Transaction ID / UTR</label>
              <input 
                type="text"
                placeholder="Enter 12-digit UTR number"
                value={transactionId}
                onChange={(e) => setTransactionId(e.target.value)}
                className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-primary transition-colors"
              />
              <p className="text-slate-500 text-[10px] mt-2 italic px-1">*Check your PhonePe transaction details for the UTR/Transaction ID.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {[
                { label: "Memory", val: planDetails.ram },
                { label: "vCPU", val: planDetails.cpu },
                { label: "Storage", val: planDetails.storage },
                { label: "Activation", val: "Instant" },
              ].map((item) => (
                <div key={item.label} className="bg-slate-900/50 p-4 rounded-2xl border border-slate-800 hover:border-slate-700 transition-colors">
                  <div className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mb-1">{item.label}</div>
                  <div className="text-white font-bold">{item.val}</div>
                </div>
              ))}
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4 text-slate-300">
                <div className="w-8 h-8 bg-green-500/10 rounded-lg flex items-center justify-center"><CheckCircle2 className="w-4 h-4 text-green-500" /></div>
                <span className="text-sm">Manual Verification Enabled</span>
              </div>
              <div className="flex items-center gap-4 text-slate-300">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center"><Zap className="w-4 h-4 text-primary" /></div>
                <span className="text-sm">Automatic resource allocation</span>
              </div>
            </div>

            <button
              onClick={handleActivate}
              disabled={loading}
              className="group w-full py-5 bg-primary hover:bg-primary-dark text-slate-900 font-black rounded-2xl flex items-center justify-center gap-3 transition-all border-glow text-lg disabled:opacity-50"
            >
              {loading ? "Verifying..." : (
                <>
                  Active My Plan
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </div>

          <div className="text-center">
            <p className="text-slate-500 text-xs">
              By proceeding, you agree to our Terms and Conditions. <br />
              Need help? <span className="text-primary hover:underline cursor-pointer">Contact Support</span>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-primary">Loading...</div>}>
        <CheckoutContent />
      </Suspense>
    </main>
  );
}

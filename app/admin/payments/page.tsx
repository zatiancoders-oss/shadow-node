"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { Shield, CreditCard, User, Clock, CheckCircle2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface Payment {
  id: string;
  transactionId: string;
  amount: number;
  plan: string;
  status: string;
  createdAt: string;
  user: {
    email: string;
    username: string;
  };
}

export default function AdminPaymentsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated" || (session && (session.user as any).role !== "ADMIN")) {
      router.push("/");
    } else if (status === "authenticated") {
      fetchPayments();
    }
  }, [status, session]);

  const fetchPayments = async () => {
    try {
      const res = await fetch("/api/admin/payments");
      const data = await res.json();
      setPayments(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (paymentId: string, newStatus: string) => {
    try {
        await fetch("/api/admin/payments", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ paymentId, status: newStatus }),
        });
        fetchPayments();
    } catch (err) {
        console.error(err);
    }
  }

  if (status === "loading" || loading) {
    return <div className="min-h-screen flex items-center justify-center text-primary">Authenticating Admin...</div>;
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs mb-2">
              <Shield className="w-4 h-4" />
              Secure Admin Area
            </div>
            <h1 className="text-5xl font-orbitron font-black uppercase">
              REVENUE <span className="text-primary text-glow">TRACKER</span>
            </h1>
          </div>
          <div className="glass px-6 py-4 rounded-2xl border border-slate-800 flex items-center gap-8">
            <div>
                <p className="text-slate-500 text-[10px] uppercase font-bold mb-1">Total Payments</p>
                <p className="text-2xl font-black text-white">{payments.length}</p>
            </div>
            <div className="w-px h-10 bg-slate-800" />
            <div>
                <p className="text-slate-500 text-[10px] uppercase font-bold mb-1">Recent Revenue</p>
                <p className="text-2xl font-black text-primary">₹{payments.reduce((acc, p) => acc + p.amount, 0).toLocaleString()}</p>
            </div>
          </div>
        </header>

        <div className="glass rounded-[32px] border border-slate-800 overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-900/50 border-b border-slate-800">
                <th className="px-8 py-6 text-slate-400 text-xs uppercase font-bold tracking-widest">User Details</th>
                <th className="px-8 py-6 text-slate-400 text-xs uppercase font-bold tracking-widest">Transaction Info</th>
                <th className="px-8 py-6 text-slate-400 text-xs uppercase font-bold tracking-widest">Plan & Amount</th>
                <th className="px-8 py-6 text-slate-400 text-xs uppercase font-bold tracking-widest">Status</th>
                <th className="px-8 py-6 text-slate-400 text-xs uppercase font-bold tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {payments.map((payment, i) => (
                <motion.tr 
                  key={payment.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="hover:bg-primary/5 transition-colors group"
                >
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700">
                        <User className="w-5 h-5 text-slate-400" />
                      </div>
                      <div>
                        <p className="text-white font-bold">{payment.user.username}</p>
                        <p className="text-slate-500 text-xs">{payment.user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2 text-slate-300 font-mono text-sm bg-slate-900/50 px-3 py-1.5 rounded-lg border border-slate-800 w-fit">
                      <CreditCard className="w-3.5 h-3.5 text-primary" />
                      {payment.transactionId}
                    </div>
                    <div className="flex items-center gap-1.5 mt-2 text-slate-500 text-[10px] uppercase font-bold">
                        <Clock className="w-3 h-3" />
                        {new Date(payment.createdAt).toLocaleString()}
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex flex-col gap-1">
                        <span className="text-white font-bold uppercase text-xs tracking-wider">{payment.plan}</span>
                        <span className="text-xl font-black text-primary">₹{payment.amount}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest inline-flex items-center gap-1.5",
                      payment.status === "approved" ? "bg-green-500/10 text-green-500 border border-green-500/20" :
                      payment.status === "pending" ? "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20" :
                      "bg-red-500/10 text-red-500 border border-red-500/20"
                    )}>
                      <span className={cn("w-1.5 h-1.5 rounded-full", 
                        payment.status === "approved" ? "bg-green-500" : 
                        payment.status === "pending" ? "bg-yellow-500 animate-pulse" : "bg-red-500"
                      )} />
                      {payment.status}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => updateStatus(payment.id, "approved")}
                        className="p-2 bg-slate-800 hover:bg-green-500/20 rounded-lg border border-slate-700 hover:border-green-500/30 transition-all text-slate-400 hover:text-green-500"
                        title="Approve"
                      >
                        <CheckCircle2 className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => updateStatus(payment.id, "rejected")}
                        className="p-2 bg-slate-800 hover:bg-red-500/20 rounded-lg border border-slate-700 hover:border-red-500/30 transition-all text-slate-400 hover:text-red-500"
                        title="Reject"
                      >
                        <XCircle className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
              {payments.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-8 py-20 text-center text-slate-500 font-medium italic">
                    No transactions found yet. Deployment is ready for revenue.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}

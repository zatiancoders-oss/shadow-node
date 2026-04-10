"use client";
import { useState } from "react";
import { Coins, Plus, Minus, Loader2, Cpu, Database, HardDrive, Activity, MessageSquareCode } from "lucide-react";
import { useRouter } from "next/navigation";

interface CoinStoreProps {
  coins: number;
}

export default function CoinStore({ coins }: CoinStoreProps) {
  const [loading, setLoading] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [codeLoading, setCodeLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const router = useRouter();

  const handleBuy = async (resource: string, amount: number) => {
    setLoading(resource);
    setMessage({ type: "", text: "" });
    try {
      const res = await fetch("/api/store/buy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resource, amount }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to purchase");
      setMessage({ type: "success", text: data.message });
      router.refresh();
    } catch (err: any) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setLoading(null);
    }
  };

  const handleRedeem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code) return;
    setCodeLoading(true);
    setMessage({ type: "", text: "" });
    try {
      const res = await fetch("/api/codes/redeem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Invalid code");
      setMessage({ type: "success", text: data.message });
      setCode("");
      router.refresh();
    } catch (err: any) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setCodeLoading(false);
    }
  };

  const storeItems = [
    { id: "memory", name: "RAM Memory", icon: Database, unit: "1GB", price: 100 },
    { id: "cpu", name: "CPU Power", icon: Cpu, unit: "100%", price: 100 },
    { id: "disk", name: "Disk Space", icon: HardDrive, unit: "10GB", price: 50 },
    { id: "allocation", name: "Allocations", icon: Activity, unit: "1 Extra", price: 50 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
      <div className="lg:col-span-2 glass p-8 rounded-3xl border border-slate-800">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-500/20 rounded-2xl flex items-center justify-center border border-amber-500/20">
              <Coins className="text-amber-500 w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-orbitron font-bold text-white uppercase tracking-tight">Resource <span className="text-primary text-glow">Store</span></h2>
              <p className="text-xs text-slate-500">Buy credits to increase your server limits</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-orbitron font-black text-amber-500">{coins}</div>
            <div className="text-[10px] uppercase font-bold text-slate-500 tracking-widest">Available Coins</div>
          </div>
        </div>

        {message.text && (
          <div className={`mb-6 p-4 rounded-xl border text-sm ${message.type === 'success' ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-red-500/10 border-red-500/20 text-red-400'}`}>
            {message.text}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {storeItems.map((item) => (
            <div key={item.id} className="bg-slate-900/50 border border-slate-800 p-4 rounded-2xl flex items-center justify-between group hover:border-primary/30 transition-all">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-800 rounded-lg group-hover:bg-primary/10 transition-colors">
                  <item.icon className="w-5 h-5 text-slate-400 group-hover:text-primary" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{item.name}</div>
                  <div className="text-[10px] text-slate-500 font-bold uppercase">{item.unit} • {item.price} Coins</div>
                </div>
              </div>
              <button
                onClick={() => handleBuy(item.id, 1)}
                disabled={loading !== null || coins < item.price}
                className="px-4 py-2 bg-primary/10 hover:bg-primary text-primary hover:text-slate-900 text-xs font-bold rounded-lg transition-all disabled:opacity-50"
              >
                {loading === item.id ? <Loader2 className="w-4 h-4 animate-spin" /> : "Buy"}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="glass p-8 rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900/50 to-slate-950/50">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center border border-primary/20">
            <MessageSquareCode className="text-primary w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-orbitron font-bold text-white uppercase tracking-tight">Redeem <span className="text-primary text-glow">Code</span></h2>
          </div>
        </div>

        <form onSubmit={handleRedeem} className="space-y-4">
          <div>
            <input
              type="text"
              placeholder="ENTER-CODE-HERE"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-4 text-white font-mono focus:outline-none focus:border-primary transition-all text-center uppercase tracking-widest"
              required
            />
          </div>
          <button
            type="submit"
            disabled={codeLoading}
            className="w-full py-4 bg-primary hover:bg-primary-dark text-slate-900 font-bold rounded-xl transition-all border-glow flex items-center justify-center gap-2"
          >
            {codeLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Redeem Now"}
          </button>
        </form>
        <p className="mt-6 text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-relaxed">
          Codes can be found on our discord or given during events. Use them to get free coins or resources!
        </p>
      </div>
    </div>
  );
}

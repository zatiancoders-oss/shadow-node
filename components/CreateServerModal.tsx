"use client";

import { useState } from "react";
import { Plus, X, AlertCircle, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

interface CreateServerModalProps {
  available: {
    cpu: number;
    memory: number;
    disk: number;
    databases: number;
    backups: number;
    allocations: number;
  };
}

export default function CreateServerModal({ available }: CreateServerModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    software: "paper",
    plan: "custom",
    cpu: 100,
    memory: 2048,
    disk: 10240,
    databases: 0,
    backups: 0,
    allocations: 1,
  });

  const plans: Record<string, any> = {
    dirt: { cpu: 100, memory: 2048, disk: 20480, name: "Dirt" },
    stone: { cpu: 200, memory: 4096, disk: 40960, name: "Stone" },
    iron: { cpu: 300, memory: 6144, disk: 61440, name: "Iron" },
    gold: { cpu: 400, memory: 8192, disk: 81920, name: "Gold" },
    diamond: { cpu: 600, memory: 12288, disk: 122880, name: "Diamond" },
    netherite: { cpu: 800, memory: 16384, disk: 163840, name: "Netherite" },
    starter: { cpu: 200, memory: 4096, disk: 40960, name: "Starter" },
    premium: { cpu: 400, memory: 8192, disk: 81920, name: "Premium" },
    enterprise: { cpu: 800, memory: 16384, disk: 163840, name: "Enterprise" },
    custom: { name: "Custom" }
  };

  const handlePlanChange = (planId: string) => {
    if (planId === "custom") {
      setFormData({ ...formData, plan: "custom" });
      return;
    }
    const specs = plans[planId];
    setFormData({
      ...formData,
      plan: planId,
      cpu: specs.cpu,
      memory: specs.memory,
      disk: specs.disk,
      databases: planId === 'enterprise' ? 3 : 1,
      backups: planId === 'enterprise' ? 3 : 1,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Client-side validation
    if (formData.cpu > available.cpu || 
        formData.memory > available.memory || 
        formData.disk > available.disk) {
      setError("Insufficient resources. You cannot exceed your assigned limits.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/servers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to create server");
      }

      setIsOpen(false);
      router.refresh();
      // Reset form
      setFormData({ name: "", software: "paper", plan: "custom", cpu: 100, memory: 2048, disk: 10240, databases: 0, backups: 0, allocations: 1 });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-dark text-slate-900 font-bold rounded-xl transition-all border-glow whitespace-nowrap"
      >
        <Plus className="w-5 h-5" />
        Create Server
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={() => !loading && setIsOpen(false)} />
          
          <div className="glass w-full max-w-2xl rounded-3xl border border-slate-800 p-8 relative overflow-hidden animate-in fade-in zoom-in duration-300 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-orbitron font-black text-white uppercase tracking-tight">
                Create New <span className="text-primary">Server</span>
              </h2>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 text-slate-500 hover:text-white transition-colors"
                disabled={loading}
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400 text-sm">
                <AlertCircle className="w-5 h-5 shrink-0" />
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Server Name</label>
                  <input
                    type="text"
                    required
                    placeholder="My Gaming Server"
                    className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-all"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Select Plan</label>
                  <select
                    className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-all appearance-none"
                    value={formData.plan}
                    onChange={(e) => handlePlanChange(e.target.value)}
                  >
                    <optgroup label="Budget Series">
                      <option value="dirt">Dirt Plan</option>
                      <option value="stone">Stone Plan</option>
                      <option value="iron">Iron Plan</option>
                      <option value="gold">Gold Plan</option>
                      <option value="diamond">Diamond Plan</option>
                      <option value="netherite">Netherite Plan</option>
                    </optgroup>
                    <optgroup label="Premium Series">
                      <option value="starter">Starter Plan</option>
                      <option value="premium">Premium Plan</option>
                      <option value="enterprise">Enterprise Plan</option>
                    </optgroup>
                    <option value="custom">Custom (Free Choice)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Server Software</label>

                <select
                  className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-all appearance-none"
                  value={formData.software}
                  onChange={(e) => setFormData({ ...formData, software: e.target.value })}
                >
                  <option value="paper">Paper (Recommended)</option>
                  <option value="spigot">Spigot</option>
                  <option value="vanilla">Vanilla</option>
                  <option value="forge">Forge (Mods)</option>
                  <option value="bungeecord">BungeeCord (Proxy)</option>
                  <option value="purpur">Purpur</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">CPU Allocation (%)</label>
                  <input
                    type="number"
                    required
                    min={10}
                    className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-all"
                    value={formData.cpu}
                    onChange={(e) => setFormData({ ...formData, cpu: parseInt(e.target.value) })}
                  />
                  <p className="text-[10px] text-slate-500 mt-1">Available: {available.cpu}%</p>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">RAM (MB)</label>
                  <input
                    type="number"
                    required
                    min={128}
                    className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-all"
                    value={formData.memory}
                    onChange={(e) => setFormData({ ...formData, memory: parseInt(e.target.value) })}
                  />
                  <p className="text-[10px] text-slate-500 mt-1">Available: {available.memory}MB</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Disk Space (MB)</label>
                  <input
                    type="number"
                    required
                    min={512}
                    className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-all"
                    value={formData.disk}
                    onChange={(e) => setFormData({ ...formData, disk: parseInt(e.target.value) })}
                  />
                  <p className="text-[10px] text-slate-500 mt-1">Available: {available.disk}MB</p>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Databases</label>
                  <input
                    type="number"
                    required
                    min={0}
                    className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-all"
                    value={formData.databases}
                    onChange={(e) => setFormData({ ...formData, databases: parseInt(e.target.value) })}
                  />
                  <p className="text-[10px] text-slate-500 mt-1">Available: {available.databases}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Backups</label>
                  <input
                    type="number"
                    required
                    min={0}
                    className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-all"
                    value={formData.backups}
                    onChange={(e) => setFormData({ ...formData, backups: parseInt(e.target.value) })}
                  />
                  <p className="text-[10px] text-slate-500 mt-1">Available: {available.backups}</p>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Allocations</label>
                  <input
                    type="number"
                    required
                    min={1}
                    className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-all"
                    value={formData.allocations}
                    onChange={(e) => setFormData({ ...formData, allocations: parseInt(e.target.value) })}
                  />
                  <p className="text-[10px] text-slate-500 mt-1">Available: {available.allocations}</p>
                </div>
              </div>

              {/* Quick GB to MB Converter */}
              <div className="bg-slate-900/30 p-4 rounded-xl border border-slate-800/50 flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="text-xs text-slate-400 font-medium">Quick Calculator: <span className="text-slate-300">GB to MB</span></div>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <input 
                      type="number" 
                      min="0"
                      onChange={(e) => {
                        const val = e.target.value ? Number(e.target.value) * 1024 : 0;
                        const el = document.getElementById('mb-result');
                        if (el) el.innerText = val + ' MB';
                      }}
                      className="w-20 bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-primary/50" 
                      placeholder="e.g. 4" 
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 font-bold">GB</span>
                  </div>
                  <span className="text-slate-500">=</span>
                  <div className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 min-w-[80px] text-center">
                    <span id="mb-result" className="text-primary font-bold text-sm">0 MB</span>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-primary hover:bg-primary-dark text-slate-900 font-bold rounded-xl transition-all border-glow flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Provisioning...
                  </>
                ) : (
                  "Create Server Now"
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

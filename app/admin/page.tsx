"use client";

import { useState, useEffect } from "react";
import { Users, Key, AlertTriangle, Plus, X } from "lucide-react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  
  const [activeTab, setActiveTab] = useState("users");
  const [users, setUsers] = useState<any[]>([]);
  const [codes, setCodes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // New Code Form
  const [newCode, setNewCode] = useState("");
  const [newCoins, setNewCoins] = useState("");
  const [newUses, setNewUses] = useState("");
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
      return;
    }
    if (session?.user && (session.user as any).role !== "ADMIN") {
      router.push("/dashboard");
      return;
    }
    if (status === "authenticated") {
      fetchData();
    }
  }, [status, session]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const usersRes = await fetch("/api/admin/users");
      const codesRes = await fetch("/api/admin/codes");
      
      if (usersRes.ok) setUsers(await usersRes.json());
      if (codesRes.ok) setCodes(await codesRes.json());
    } catch (err) {
      console.error("Error fetching data", err);
    }
    setLoading(false);
  };

  const handleCreateCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setError("");
    
    try {
      const res = await fetch("/api/admin/codes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: newCode,
          coins: parseInt(newCoins),
          uses: parseInt(newUses)
        })
      });
      
      if (!res.ok) throw new Error(await res.text());
      
      const created = await res.json();
      setCodes([created, ...codes]);
      setNewCode("");
      setNewCoins("");
      setNewUses("");
    } catch (err: any) {
      setError(err.message || "Failed to create code");
    }
    setCreating(false);
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen bg-[#050510] flex items-center justify-center p-6 text-white font-sans">
        <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050510] text-white p-6 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-emerald-600">
              Admin Portal
            </h1>
            <p className="text-gray-400 mt-1">Manage users and system resources</p>
          </div>
          
          <div className="flex space-x-2 bg-white/5 p-1 rounded-xl w-max border border-white/10">
            <button
              onClick={() => setActiveTab("users")}
              className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-all ${activeTab === "users" ? "bg-emerald-500/20 text-emerald-400" : "text-gray-400 hover:text-white"}`}
            >
              <Users className="w-4 h-4" />
              <span>Users</span>
            </button>
            <button
              onClick={() => setActiveTab("codes")}
              className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-all ${activeTab === "codes" ? "bg-emerald-500/20 text-emerald-400" : "text-gray-400 hover:text-white"}`}
            >
              <Key className="w-4 h-4" />
              <span>Redeem Codes</span>
            </button>
          </div>
        </div>

        {/* Users Tab */}
        {activeTab === "users" && (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 overflow-x-auto">
            <h2 className="text-xl font-bold mb-6 flex items-center space-x-2">
              <Users className="w-5 h-5 text-emerald-400" />
              <span>Registered Users ({users.length})</span>
            </h2>
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/10 text-gray-400">
                  <th className="pb-3 font-medium">Username</th>
                  <th className="pb-3 font-medium">Email</th>
                  <th className="pb-3 font-medium">Coins</th>
                  <th className="pb-3 font-medium">Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {users.map((user, i) => (
                  <tr key={i} className="hover:bg-white/[0.02]">
                    <td className="py-4 text-emerald-400 font-medium">{user.username}</td>
                    <td className="py-4 text-gray-300">{user.email}</td>
                    <td className="py-4 text-amber-400">{user.coins || 0}</td>
                    <td className="py-4">
                      <span className={`px-2 py-1 rounded text-xs ${user.role === 'ADMIN' ? 'bg-purple-500/20 text-purple-400' : 'bg-gray-500/20 text-gray-400'}`}>
                        {user.role || 'USER'}
                      </span>
                    </td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-gray-500">No users found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Codes Tab */}
        {activeTab === "codes" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-6">
                <h2 className="text-xl font-bold mb-4 flex items-center space-x-2 text-emerald-400">
                  <Plus className="w-5 h-5" />
                  <span>Generate Code</span>
                </h2>
                
                {error && (
                  <div className="mb-4 bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg flex items-center space-x-2 text-sm">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}
                
                <form onSubmit={handleCreateCode} className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Code String</label>
                    <input 
                      required
                      value={newCode}
                      onChange={(e) => setNewCode(e.target.value.toUpperCase())}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-emerald-500/50 uppercase" 
                      placeholder="e.g. FREECOINS"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Coins Amount</label>
                    <input 
                      required
                      type="number"
                      min="1"
                      value={newCoins}
                      onChange={(e) => setNewCoins(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-emerald-500/50" 
                      placeholder="e.g. 1000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Usage Limit</label>
                    <input 
                      required
                      type="number"
                      min="1"
                      value={newUses}
                      onChange={(e) => setNewUses(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-emerald-500/50" 
                      placeholder="e.g. 50"
                    />
                  </div>
                  <button 
                    disabled={creating}
                    type="submit" 
                    className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-xl transition-all"
                  >
                    {creating ? "Generating..." : "Generate Code"}
                  </button>
                </form>
              </div>
            </div>
            
            <div className="lg:col-span-2">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 overflow-x-auto">
                <h2 className="text-xl font-bold mb-6 flex items-center space-x-2">
                  <Key className="w-5 h-5 text-emerald-400" />
                  <span>Active Codes</span>
                </h2>
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-white/10 text-gray-400">
                      <th className="pb-3 font-medium">Code</th>
                      <th className="pb-3 font-medium">Coins Value</th>
                      <th className="pb-3 font-medium">Uses Left</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {codes.map((c, i) => (
                      <tr key={i} className="hover:bg-white/[0.02]">
                        <td className="py-4 text-emerald-400 font-mono font-bold tracking-wider">{c.code}</td>
                        <td className="py-4 text-amber-400">+{c.coins}</td>
                        <td className="py-4 text-gray-300">
                          {c.uses > 0 ? (
                            <span>{c.uses} uses</span>
                          ) : (
                            <span className="text-red-400">Exhausted</span>
                          )}
                        </td>
                      </tr>
                    ))}
                    {codes.length === 0 && (
                      <tr>
                        <td colSpan={3} className="py-8 text-center text-gray-500">No active codes</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

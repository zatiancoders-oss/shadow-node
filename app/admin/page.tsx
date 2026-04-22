"use client";

import { useState, useEffect } from "react";
import { Users, Key, AlertTriangle, Plus, CreditCard, Server, Check, X, Edit, Save } from "lucide-react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  
  const [activeTab, setActiveTab] = useState("users");
  const [loading, setLoading] = useState(true);
  
  // Data States
  const [users, setUsers] = useState<any[]>([]);
  const [codes, setCodes] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);
  const [servers, setServers] = useState<any[]>([]);
  const [panelUsers, setPanelUsers] = useState<any[]>([]);
  const [panelServers, setPanelServers] = useState<any[]>([]);
  
  // Edit User State
  const [editingUser, setEditingUser] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<any>({});
  
  // Edit Panel Server State
  const [editingPanelServer, setEditingPanelServer] = useState<number | null>(null);
  const [panelServerForm, setPanelServerForm] = useState<any>({});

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
      const [uRes, cRes, pRes, sRes, puRes, psRes] = await Promise.all([
        fetch("/api/admin/users"),
        fetch("/api/admin/codes"),
        fetch("/api/admin/payments"),
        fetch("/api/admin/servers"),
        fetch("/api/admin/panel/users"),
        fetch("/api/admin/panel/servers")
      ]);
      
      if (uRes.ok) setUsers(await uRes.json());
      if (cRes.ok) setCodes(await cRes.json());
      if (pRes.ok) setPayments(await pRes.json());
      if (sRes.ok) setServers(await sRes.json());
      if (puRes.ok) setPanelUsers(await puRes.json());
      if (psRes.ok) setPanelServers(await psRes.json());
    } catch (err) {
      console.error("Error fetching admin data", err);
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
      setNewCode(""); setNewCoins(""); setNewUses("");
    } catch (err: any) {
      setError(err.message || "Failed to create code");
    }
    setCreating(false);
  };

  const handlePaymentStatus = async (paymentId: string, newStatus: string) => {
    try {
      const res = await fetch("/api/admin/payments", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paymentId, status: newStatus })
      });
      if (res.ok) {
        setPayments(payments.map(p => p.utrId === paymentId || p.id === paymentId ? { ...p, status: newStatus } : p));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const saveUserEdit = async (userId: string) => {
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, ...editForm })
      });
      if (res.ok) {
        setUsers(users.map(u => u.id === userId ? { ...u, ...editForm } : u));
        setEditingUser(null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handlePanelServerAction = async (serverId: number, action: string) => {
    if (action === "delete" && !confirm("Are you sure you want to permanently delete this server?")) return;
    try {
      const res = await fetch("/api/admin/panel/servers/action", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ serverId, action })
      });
      if (res.ok) {
        if (action === "delete") {
          setPanelServers(panelServers.filter(s => s.id !== serverId));
        } else if (action === "suspend") {
          setPanelServers(panelServers.map(s => s.id === serverId ? { ...s, suspended: true } : s));
        } else if (action === "unsuspend") {
          setPanelServers(panelServers.map(s => s.id === serverId ? { ...s, suspended: false } : s));
        }
      } else {
        alert("Action failed. See console.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const savePanelServerEdit = async (serverId: number) => {
    try {
      const res = await fetch("/api/admin/panel/servers", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ serverId, ...panelServerForm })
      });
      if (res.ok) {
        setPanelServers(panelServers.map(s => s.id === serverId ? { ...s, limits: { ...s.limits, memory: panelServerForm.memory, cpu: panelServerForm.cpu, disk: panelServerForm.disk, swap: panelServerForm.swap, io: panelServerForm.io }, feature_limits: { ...s.feature_limits, databases: panelServerForm.databases, backups: panelServerForm.backups, allocations: panelServerForm.allocations } } : s));
        setEditingPanelServer(null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen bg-[#050510] flex items-center justify-center p-6 text-white">
        <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // Summary Metrics
  const totalCoins = users.reduce((acc, u) => acc + (u.coins || 0), 0);
  const runningServers = servers.filter(s => s.status === "running").length;
  const pendingPayments = payments.filter(p => p.status === "pending").length;

  return (
    <div className="min-h-screen bg-[#050510] text-white p-6 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header & Stats */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-emerald-600">
              Admin Portal
            </h1>
            <p className="text-gray-400 mt-1">Manage everything from one place</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center space-x-4">
            <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-xl"><Users /></div>
            <div>
              <p className="text-gray-400 text-sm">Total Users</p>
              <p className="text-2xl font-bold">{users.length}</p>
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center space-x-4">
            <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl"><Server /></div>
            <div>
              <p className="text-gray-400 text-sm">Servers</p>
              <p className="text-2xl font-bold">{servers.length}</p>
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center space-x-4">
            <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl"><CreditCard /></div>
            <div>
              <p className="text-gray-400 text-sm">Pending KYC</p>
              <p className="text-2xl font-bold">{pendingPayments}</p>
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center space-x-4">
            <div className="p-3 bg-purple-500/20 text-purple-400 rounded-xl"><Key /></div>
            <div>
              <p className="text-gray-400 text-sm">Circulating Coins</p>
              <p className="text-2xl font-bold">{totalCoins}</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-2 bg-white/5 p-1 rounded-xl w-full overflow-x-auto border border-white/10 no-scrollbar">
          {["users", "servers", "payments", "codes", "panel-users", "panel-servers", "site-control"].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-lg flex items-center space-x-2 transition-all whitespace-nowrap ${activeTab === tab ? "bg-emerald-500/20 text-emerald-400" : "text-gray-400 hover:text-white"}`}
            >
              <span className="capitalize font-medium">{tab.replace("-", " ")}</span>
            </button>
          ))}
        </div>

        {/* --- SITE CONTROL TAB --- */}
        {activeTab === "site-control" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <AlertTriangle className="text-amber-500" /> Maintenance Mode
              </h2>
              <div className="flex items-center justify-between p-4 bg-black/20 rounded-xl border border-white/5">
                <div>
                  <p className="font-bold">System Status</p>
                  <p className="text-sm text-gray-400">Enable to block all public access</p>
                </div>
                <button className="px-6 py-2 bg-red-500/20 text-red-500 rounded-lg font-bold border border-red-500/30 hover:bg-red-500 hover:text-white transition-all">DISABLE</button>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Plus className="text-emerald-500" /> Site-wide Alert
              </h2>
              <textarea 
                placeholder="Post a notification to all users..."
                className="w-full h-24 bg-black/30 border border-white/10 rounded-xl p-4 text-sm outline-none focus:border-emerald-500 transition-colors mb-4"
              />
              <button className="w-full py-3 bg-emerald-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/20">POST NOTIFICATION</button>
            </div>
          </div>
        )}

        {/* --- USERS TAB --- */}
        {activeTab === "users" && (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/10 text-gray-400">
                  <th className="pb-3 font-medium">Username / Email</th>
                  <th className="pb-3 font-medium">Coins</th>
                  <th className="pb-3 font-medium">Role</th>
                  <th className="pb-3 font-medium">Limits (RAM/CPU/Disk)</th>
                  <th className="pb-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-white/[0.02]">
                    <td className="py-4">
                      <div className="font-medium text-emerald-400">{user.username}</div>
                      <div className="text-xs text-gray-500">{user.email}</div>
                    </td>
                    <td className="py-4 font-mono text-amber-400">
                      {editingUser === user.id ? (
                        <input className="w-20 bg-black/50 text-white rounded px-2 py-1 outline-none" type="number" value={editForm.coins} onChange={e => setEditForm({...editForm, coins: e.target.value})} />
                      ) : user.coins || 0}
                    </td>
                    <td className="py-4">
                      {editingUser === user.id ? (
                        <select className="bg-black/50 text-white rounded px-2 py-1 border border-white/10 outline-none" value={editForm.role} onChange={e => setEditForm({...editForm, role: e.target.value})}>
                          <option value="USER">USER</option>
                          <option value="ADMIN">ADMIN</option>
                        </select>
                      ) : (
                        <span className={`px-2 py-1 rounded text-xs ${user.role === 'ADMIN' ? 'bg-purple-500/20 text-purple-400' : 'bg-gray-500/20 text-gray-400'}`}>{user.role || 'USER'}</span>
                      )}
                    </td>
                    <td className="py-4 text-sm text-gray-400">
                      {editingUser === user.id ? (
                        <div className="flex gap-2">
                          <input className="w-20 bg-black/50 rounded px-2 py-1 outline-none text-white border border-white/10" placeholder="RAM" type="number" value={editForm.memory_limit} onChange={e => setEditForm({...editForm, memory_limit: e.target.value})} />
                          <input className="w-20 bg-black/50 rounded px-2 py-1 outline-none text-white border border-white/10" placeholder="CPU" type="number" value={editForm.cpu_limit} onChange={e => setEditForm({...editForm, cpu_limit: e.target.value})} />
                          <input className="w-20 bg-black/50 rounded px-2 py-1 outline-none text-white border border-white/10" placeholder="Disk" type="number" value={editForm.disk_limit} onChange={e => setEditForm({...editForm, disk_limit: e.target.value})} />
                        </div>
                      ) : (
                        `${user.memory_limit}MB / ${user.cpu_limit}% / ${user.disk_limit}MB`
                      )}
                    </td>
                    <td className="py-4 text-center align-middle">
                      {editingUser === user.id ? (
                        <div className="flex gap-2 items-center justify-center">
                          <button onClick={() => saveUserEdit(user.id)} className="flex items-center justify-center p-2 bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500 hover:text-white rounded-lg transition-colors"><Save className="w-4 h-4" /></button>
                          <button onClick={() => setEditingUser(null)} className="flex items-center justify-center p-2 bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white rounded-lg transition-colors"><X className="w-4 h-4" /></button>
                        </div>
                      ) : (
                        <div className="flex gap-2 items-center justify-center">
                          <button onClick={() => {
                            setEditingUser(user.id);
                            setEditForm({ coins: user.coins, role: user.role || 'USER', memory_limit: user.memory_limit, cpu_limit: user.cpu_limit, disk_limit: user.disk_limit });
                          }} className="flex items-center justify-center p-2 bg-white/5 hover:bg-white/10 text-gray-400 rounded-lg transition-colors"><Edit className="w-4 h-4" /></button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* --- SERVERS TAB --- */}
        {activeTab === "servers" && (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/10 text-gray-400">
                  <th className="pb-3 font-medium">Server Name (ID)</th>
                  <th className="pb-3 font-medium">Owner ID</th>
                  <th className="pb-3 font-medium">Plan/Software</th>
                  <th className="pb-3 font-medium">Resources</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {servers.map((s, i) => (
                  <tr key={i} className="hover:bg-white/[0.02]">
                    <td className="py-4">
                      <div className="font-bold text-white">{s.name}</div>
                      <div className="text-xs text-gray-500 font-mono">{s.identifier}</div>
                    </td>
                    <td className="py-4 text-gray-400 text-sm font-mono truncate max-w-[120px]">{s.userId}</td>
                    <td className="py-4 text-emerald-400 capitalize">{s.plan}</td>
                    <td className="py-4 text-gray-400 text-sm">{s.memory}MB RAM | {s.cpu}% CPU</td>
                    <td className="py-4">
                      <span className={`px-2 py-1 rounded text-xs ${s.status === 'running' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>
                        {s.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* --- PAYMENTS TAB --- */}
        {activeTab === "payments" && (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/10 text-gray-400">
                  <th className="pb-3 font-medium">Date</th>
                  <th className="pb-3 font-medium">User Email</th>
                  <th className="pb-3 font-medium">Plan / Value</th>
                  <th className="pb-3 font-medium">UTR / Transaction ID</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {payments.map((p, i) => (
                  <tr key={i} className="hover:bg-white/[0.02]">
                    <td className="py-4 text-gray-400 text-sm">{new Date(p.createdAt?.toMillis ? p.createdAt.toMillis() : Date.now()).toLocaleDateString()}</td>
                    <td className="py-4 text-emerald-400">{p.userEmail}</td>
                    <td className="py-4 text-white capitalize">{p.plan} Plan</td>
                    <td className="py-4 font-mono font-bold tracking-wider text-amber-500">{p.utrId}</td>
                    <td className="py-4">
                      <span className={`px-2 py-1 rounded text-xs ${
                        p.status === 'completed' ? 'bg-emerald-500/20 text-emerald-400' : 
                        p.status === 'failed' ? 'bg-red-500/20 text-red-400' : 'bg-amber-500/20 text-amber-400'
                      }`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="py-4 flex gap-2">
                      {p.status === 'pending' && (
                        <>
                          <button onClick={() => handlePaymentStatus(p.id || p.utrId, 'completed')} className="p-2 bg-emerald-500/20 hover:bg-emerald-500 text-emerald-400 hover:text-white rounded-lg transition"><Check className="w-4 h-4" /></button>
                          <button onClick={() => handlePaymentStatus(p.id || p.utrId, 'failed')} className="p-2 bg-red-500/20 hover:bg-red-500 text-red-400 hover:text-white rounded-lg transition"><X className="w-4 h-4" /></button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* --- CODES TAB --- */}
        {activeTab === "codes" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-6">
                <h2 className="text-xl font-bold mb-4 flex items-center space-x-2 text-emerald-400">
                  <Plus className="w-5 h-5" />
                  <span>Generate Code</span>
                </h2>
                {error && <div className="mb-4 text-red-500 text-sm">{error}</div>}
                <form onSubmit={handleCreateCode} className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Code String</label>
                    <input required value={newCode} onChange={(e) => setNewCode(e.target.value.toUpperCase())} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-emerald-500/50 uppercase" placeholder="e.g. FREECOINS" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Coins Amount</label>
                    <input required type="number" min="1" value={newCoins} onChange={(e) => setNewCoins(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-emerald-500/50" placeholder="e.g. 1000" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Usage Limit</label>
                    <input required type="number" min="1" value={newUses} onChange={(e) => setNewUses(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-emerald-500/50" placeholder="e.g. 50" />
                  </div>
                  <button disabled={creating} type="submit" className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-xl transition-all">
                    {creating ? "Generating..." : "Generate Code"}
                  </button>
                </form>
              </div>
            </div>
            
            <div className="lg:col-span-2">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-white/10 text-gray-400">
                      <th className="pb-3 font-medium">Code</th>
                      <th className="pb-3 font-medium">Value</th>
                      <th className="pb-3 font-medium">Uses Left</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {codes.map((c, i) => (
                      <tr key={i} className="hover:bg-white/[0.02]">
                        <td className="py-4 text-emerald-400 font-mono font-bold tracking-wider">{c.code}</td>
                        <td className="py-4 text-amber-400">+{c.coins}</td>
                        <td className="py-4 text-gray-300">{c.uses > 0 ? `${c.uses} uses` : <span className="text-red-400">Exhausted</span>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* --- PANEL USERS TAB --- */}
        {activeTab === "panel-users" && (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/10 text-gray-400">
                  <th className="pb-3 font-medium">Panel ID</th>
                  <th className="pb-3 font-medium">Username / Email</th>
                  <th className="pb-3 font-medium">Name</th>
                  <th className="pb-3 font-medium">Type</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {panelUsers.map((pu, i) => (
                  <tr key={pu.id || i} className="hover:bg-white/[0.02]">
                    <td className="py-4 font-mono text-emerald-400">{pu.id}</td>
                    <td className="py-4">
                      <div className="font-bold text-white">{pu.username}</div>
                      <div className="text-xs text-gray-500">{pu.email}</div>
                    </td>
                    <td className="py-4 text-gray-300">{pu.first_name} {pu.last_name}</td>
                    <td className="py-4">
                      <span className={`px-2 py-1 rounded text-xs ${pu.root_admin ? 'bg-purple-500/20 text-purple-400' : 'bg-gray-500/20 text-gray-400'}`}>
                        {pu.root_admin ? 'ADMIN' : 'USER'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* --- PANEL SERVERS TAB --- */}
        {activeTab === "panel-servers" && (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/10 text-gray-400">
                  <th className="pb-3 font-medium">Server ID (UUID)</th>
                  <th className="pb-3 font-medium">Name</th>
                  <th className="pb-3 font-medium">Owner ID</th>
                  <th className="pb-3 font-medium">Limits (RAM/CPU/Disk/Swap)</th>
                  <th className="pb-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {panelServers.map((ps, i) => (
                  <tr key={ps.id || i} className="hover:bg-white/[0.02]">
                    <td className="py-4 text-sm font-mono text-emerald-400">
                      {ps.id} <span className="text-xs text-gray-500">({ps.uuid?.substring(0,8)}...)</span>
                    </td>
                    <td className="py-4 font-bold text-white">{ps.name}</td>
                    <td className="py-4 text-gray-300">{ps.user}</td>
                    <td className="py-4 text-sm text-gray-400">
                      {editingPanelServer === ps.id ? (
                        <div className="flex gap-2">
                          <input className="w-16 bg-black/50 rounded px-2" placeholder="RAM" type="number" value={panelServerForm.memory} onChange={e => setPanelServerForm({...panelServerForm, memory: Number(e.target.value)})} />
                          <input className="w-16 bg-black/50 rounded px-2" placeholder="CPU" type="number" value={panelServerForm.cpu} onChange={e => setPanelServerForm({...panelServerForm, cpu: Number(e.target.value)})} />
                          <input className="w-16 bg-black/50 rounded px-2" placeholder="Disk" type="number" value={panelServerForm.disk} onChange={e => setPanelServerForm({...panelServerForm, disk: Number(e.target.value)})} />
                          <input className="w-16 bg-black/50 rounded px-2" placeholder="Swap" type="number" value={panelServerForm.swap} onChange={e => setPanelServerForm({...panelServerForm, swap: Number(e.target.value)})} />
                        </div>
                      ) : (
                        `${ps.limits?.memory}MB / ${ps.limits?.cpu}% / ${ps.limits?.disk}MB / ${ps.limits?.swap}MB`
                      )}
                    </td>
                    <td className="py-4 flex gap-2">
                      {editingPanelServer === ps.id ? (
                        <>
                          <button onClick={() => savePanelServerEdit(ps.id)} className="p-2 bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500 hover:text-white rounded-lg transition-colors"><Save className="w-4 h-4" /></button>
                          <button onClick={() => setEditingPanelServer(null)} className="p-2 bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white rounded-lg transition-colors"><X className="w-4 h-4" /></button>
                        </>
                      ) : (
                        <div className="flex gap-2 items-center flex-wrap">
                          <button onClick={() => {
                             setEditingPanelServer(ps.id);
                             setPanelServerForm({ 
                               memory: ps.limits?.memory || 0,
                               cpu: ps.limits?.cpu || 0,
                               disk: ps.limits?.disk || 0,
                               swap: ps.limits?.swap || 0,
                               io: ps.limits?.io || 500,
                               databases: ps.feature_limits?.databases || 0,
                               backups: ps.feature_limits?.backups || 0,
                               allocations: ps.feature_limits?.allocations || 0
                             });
                          }} className="p-2 bg-white/5 hover:bg-white/10 text-gray-400 rounded-lg transition-colors" title="Edit Server Config"><Edit className="w-4 h-4" /></button>
                          
                          {ps.suspended ? (
                            <button onClick={() => handlePanelServerAction(ps.id, "unsuspend")} className="p-2 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-white rounded-lg transition-colors text-xs font-bold" title="Unsuspend Server">UNSUSPEND</button>
                          ) : (
                            <button onClick={() => handlePanelServerAction(ps.id, "suspend")} className="p-2 bg-amber-500/10 hover:bg-amber-500 text-amber-400 hover:text-white rounded-lg transition-colors text-xs font-bold" title="Suspend Server">SUSPEND</button>
                          )}
                          
                          <button onClick={() => handlePanelServerAction(ps.id, "delete")} className="p-2 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white rounded-lg transition-colors" title="Delete Server"><X className="w-4 h-4" /></button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}

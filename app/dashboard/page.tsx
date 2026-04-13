import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/firebase";

export const dynamic = "force-dynamic";

import Navbar from "@/components/Navbar";
import ResourceUsage from "@/components/ResourceUsage";
import CreateServerModal from "@/components/CreateServerModal";
import CoinStore from "@/components/CoinStore";
import ServerActions from "../../components/ServerActions";
import PanelCredentials from "../../components/PanelCredentials";
import AccountSettings from "../../components/AccountSettings";
import { 
  Server as ServerIcon, 
  ExternalLink, 
  Database, 
  Cpu, 
  HardDrive,
  Activity,
} from "lucide-react";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    redirect("/login");
  }

  const sessionUser = session.user as any;

  // Fetch user and servers in parallel for faster load times
  const userPromise = db.collection("users").doc(sessionUser.id).get();
  const serversPromise = db.collection("servers").where("userId", "==", sessionUser.id).get();

  const [userDoc, serversSnap] = await Promise.all([userPromise, serversPromise]);

  if (!userDoc.exists) {
    redirect("/login");
  }
  const user = userDoc.data() as any;
  const servers = serversSnap.docs.map(d => {
    const data = d.data();
    if (data.status === 'installing') {
      // Fix visually, actual fix is done below
      return { id: d.id, ...data, status: 'running' };
    }
    return { id: d.id, ...data };
  });
  
  // Quick fix for old servers stuck in installing
  Promise.all(serversSnap.docs.map(doc => {
    if (doc.data().status === 'installing') {
      return doc.ref.update({ status: 'running' }).catch(() => {});
    }
  }));

  user.servers = servers;

  const pteroUrl = process.env.PTERODACTYL_URL;

  // Calculate resource usage
  const used = {
    cpu: user.servers.reduce((acc: number, s: any) => acc + (s as any).cpu, 0),
    memory: user.servers.reduce((acc: number, s: any) => acc + (s as any).memory, 0),
    disk: user.servers.reduce((acc: number, s: any) => acc + (s as any).disk, 0),
    databases: user.servers.reduce((acc: number, s: any) => acc + (s as any).databases, 0),
    backups: user.servers.reduce((acc: number, s: any) => acc + (s as any).backups, 0),
    allocations: user.servers.reduce((acc: number, s: any) => acc + (s as any).allocations, 0),
  };

  const limits = {
    cpu: (user as any).cpu_limit,
    memory: (user as any).memory_limit,
    disk: (user as any).disk_limit,
    databases: (user as any).databases_limit,
    backups: (user as any).backups_limit,
    allocations: (user as any).allocations_limit,
  };

  const available = {
    cpu: Math.max(0, limits.cpu - used.cpu),
    memory: Math.max(0, limits.memory - used.memory),
    disk: Math.max(0, limits.disk - used.disk),
    databases: Math.max(0, limits.databases - used.databases),
    backups: Math.max(0, limits.backups - used.backups),
    allocations: Math.max(0, limits.allocations - used.allocations),
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-orbitron font-black text-white mb-2 uppercase tracking-tight">
              Client <span className="text-primary text-glow">Dashboard</span>
            </h1>
            <p className="text-slate-400">Welcome back, {user.name || user.username}. Manage your high-performance instances here.</p>
          </div>
          
          <div className="flex items-center gap-4">
            <Link 
              href="/#pricing" 
              className="hidden md:flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition-all"
            >
              Plans
            </Link>
            <CreateServerModal available={available} />
          </div>
        </div>

        {/* Resource Overview */}
        <ResourceUsage used={used} limits={limits} />

        {/* Panel Account Info & Settings (Moved to Top) */}
        <div className="space-y-8 mb-12">
          <PanelCredentials />
          <AccountSettings />
        </div>

        {/* Coin Store & Codes */}
        <CoinStore coins={(user as any).coins || 0} />

        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-orbitron font-black text-white uppercase tracking-tight">
            Your <span className="text-primary">Servers</span>
          </h2>
          <div className="text-xs text-slate-500 font-bold uppercase tracking-widest">
            Total Instances: {user.servers.length}
          </div>
        </div>

        {user.servers.length === 0 ? (
          <div className="glass p-12 rounded-3xl border border-dashed border-slate-700 text-center">
            <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <ServerIcon className="text-slate-500 w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">No Active Servers</h2>
            <p className="text-slate-400 mb-8 max-w-md mx-auto">
              You haven't created any servers yet. Use the "Create Server" button or choose a plan to get started.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link 
                href="/#pricing" 
                className="inline-flex items-center gap-2 px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition-all border border-slate-700"
              >
                Browse Plans
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {user.servers.map((server: any) => (
              <div 
                key={server.id} 
                className="glass group p-8 rounded-3xl border border-slate-800 hover:border-primary/50 transition-all duration-300 relative overflow-hidden"
              >
                {/* Background Glow */}
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-primary/5 blur-[80px] group-hover:bg-primary/10 transition-all" />
                
                <div className="flex items-start justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center border border-primary/20 group-hover:scale-110 transition-transform">
                      <ServerIcon className="text-primary w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{server.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`w-2 h-2 rounded-full ${server.status === 'running' ? 'bg-green-500 animate-pulse' : 'bg-amber-500'}`} />
                        <span className="text-xs font-medium text-slate-400 uppercase tracking-widest">{server.status}</span>
                        <span className="text-slate-700 px-1">•</span>
                        <span className="text-xs text-slate-500 font-mono">{server.identifier}</span>
                      </div>
                    </div>
                  </div>
                  
                    <div className="flex items-center gap-2">
                    <ServerActions serverId={server.id} />
                    <a 
                      href={`${pteroUrl}/server/${server.identifier}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-slate-800 hover:bg-primary text-slate-300 hover:text-slate-900 rounded-xl transition-all"
                      title="Open in Panel"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="bg-slate-900/40 p-4 rounded-2xl border border-slate-800/50">
                    <div className="flex items-center gap-2 text-slate-500 mb-1">
                      <Activity className="w-3.5 h-3.5" />
                      <span className="text-[10px] uppercase font-bold tracking-wider">Plan</span>
                    </div>
                    <div className="text-white font-bold text-sm capitalize">{server.plan}</div>
                  </div>
                  <div className="bg-slate-900/40 p-4 rounded-2xl border border-slate-800/50">
                    <div className="flex items-center gap-2 text-slate-500 mb-1">
                      <Cpu className="w-3.5 h-3.5" />
                      <span className="text-[10px] uppercase font-bold tracking-wider">CPU</span>
                    </div>
                    <div className="text-white font-bold text-sm">
                      {server.cpu}%
                    </div>
                  </div>
                  <div className="bg-slate-900/40 p-4 rounded-2xl border border-slate-800/50">
                    <div className="flex items-center gap-2 text-slate-500 mb-1">
                      <Database className="w-3.5 h-3.5" />
                      <span className="text-[10px] uppercase font-bold tracking-wider">RAM</span>
                    </div>
                    <div className="text-white font-bold text-sm">
                      {server.memory}MB
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-slate-800/50">
                  <div className="text-xs text-slate-500">
                    <span className="font-bold text-slate-400">Disk:</span> {server.disk}MB
                  </div>
                  <a 
                    href={`${pteroUrl}/server/${server.identifier}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline text-sm font-bold flex items-center gap-1"
                  >
                    Go to Console
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

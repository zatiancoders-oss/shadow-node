"use client";

import { useState, useEffect } from "react";
import { User, Mail, ShieldCheck, Key, RefreshCw, ExternalLink, AlertTriangle } from "lucide-react";

export default function PanelCredentials() {
  const [info, setInfo] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [syncLoading, setSyncLoading] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    fetch("/api/user/panel-info")
      .then(res => res.json())
      .then(data => {
        if (!data.error) setInfo(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleSync = async () => {
    if (!newPassword || newPassword.length < 8) {
      setMessage({ type: "error", text: "Password must be at least 8 characters" });
      return;
    }

    setSyncLoading(true);
    setMessage({ type: "", text: "" });

    try {
      const res = await fetch("/api/user/sync-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: newPassword }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage({ type: "success", text: "Panel password updated! Use this to login." });
        setNewPassword("");
      } else {
        setMessage({ type: "error", text: data.error || "Failed to update" });
      }
    } catch (err) {
      setMessage({ type: "error", text: "Network error" });
    } finally {
      setSyncLoading(false);
    }
  };

  if (loading) return <div className="glass p-8 rounded-3xl border border-slate-800 animate-pulse h-40" />;

  if (!info) return (
    <div className="glass p-8 rounded-3xl border border-red-900/20 bg-red-900/5 mb-8">
      <div className="flex items-center gap-3 text-red-400 mb-2">
        <AlertTriangle className="w-5 h-5" />
        <h3 className="font-bold">Panel Account Issue</h3>
      </div>
      <p className="text-sm text-slate-400">We couldn't find your linked Pterodactyl account. Please contact support if you have active servers.</p>
    </div>
  );

  return (
    <div className="glass p-8 rounded-3xl border border-slate-800 mb-12 relative overflow-hidden">
        {/* Decorative Background */}
      <div className="absolute right-0 top-0 w-32 h-32 bg-primary/5 blur-[60px]" />

      <div className="flex flex-col lg:flex-row gap-10 items-start">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center border border-primary/20">
              <ShieldCheck className="text-primary w-5 h-5" />
            </div>
            <h2 className="text-xl font-orbitron font-bold text-white uppercase tracking-tight">Panel <span className="text-primary">Credentials</span></h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div className="bg-slate-900/40 p-4 rounded-2xl border border-slate-800/50">
              <div className="flex items-center gap-2 text-slate-500 mb-1">
                <User className="w-3.5 h-3.5" />
                <span className="text-[10px] uppercase font-bold tracking-wider">Username</span>
              </div>
              <div className="text-white font-mono text-sm">{info.username}</div>
            </div>
            <div className="bg-slate-900/40 p-4 rounded-2xl border border-slate-800/50">
              <div className="flex items-center gap-2 text-slate-500 mb-1">
                <Mail className="w-3.5 h-3.5" />
                <span className="text-[10px] uppercase font-bold tracking-wider">Email</span>
              </div>
              <div className="text-white font-mono text-sm">{info.email}</div>
            </div>
          </div>

          <p className="text-xs text-slate-500 italic mb-4">
            Use these credentials to login at <a href={info.panel_url} target="_blank" className="text-primary hover:underline">{info.panel_url}</a>
          </p>

          <a 
            href={info.panel_url} 
            target="_blank"
            className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-white transition-colors"
          >
            Open Panel <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="w-full lg:w-80 bg-slate-900/20 p-6 rounded-2xl border border-slate-800/50 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-4">
            <Key className="text-primary w-4 h-4" />
            <span className="text-xs font-bold text-white uppercase tracking-widest">Update Panel Password</span>
          </div>

          <div className="space-y-4">
            <input 
              type="password" 
              placeholder="New Panel Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl py-2.5 px-4 text-sm focus:border-primary outline-none text-white transition-all"
            />
            <button 
                onClick={handleSync}
                disabled={syncLoading}
                className="w-full py-2.5 bg-primary hover:bg-primary-dark text-slate-900 font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              {syncLoading ? <RefreshCw className="w-3 h-3 animate-spin" /> : <RefreshCw className="w-3 h-3" />}
              Sync with Panel
            </button>
          </div>

          {message.text && (
            <div className={`mt-4 p-3 rounded-lg text-[10px] font-medium border ${message.type === 'success' ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-red-500/10 border-red-500/20 text-red-400'}`}>
              {message.text}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

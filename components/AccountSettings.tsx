"use client";

import { useState } from "react";
import { User, Mail, Lock, Save, RefreshCw, CheckCircle2, AlertCircle, Eye, EyeOff, Copy, Check, Wand2 } from "lucide-react";

export default function AccountSettings() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const generatePassword = () => {
    const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lower = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*";
    const all = upper + lower + numbers + symbols;
    let pass = "";
    pass += upper[Math.floor(Math.random() * upper.length)];
    pass += lower[Math.floor(Math.random() * lower.length)];
    pass += numbers[Math.floor(Math.random() * numbers.length)];
    pass += symbols[Math.floor(Math.random() * symbols.length)];
    for (let i = 4; i < 14; i++) {
      pass += all[Math.floor(Math.random() * all.length)];
    }
    pass = pass.split("").sort(() => Math.random() - 0.5).join("");
    setPassword(pass);
    setShowPassword(true);
  };

  const copyPassword = async () => {
    if (!password) return;
    await navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email && !password) {
      setMessage({ type: "error", text: "Please enter a new email or password to change." });
      return;
    }

    setLoading(true);
    setMessage({ type: "", text: "" });

    try {
      const res = await fetch("/api/user/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email || undefined, password: password || undefined }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage({ type: "success", text: data.message });
        setEmail("");
        setPassword("");
      } else {
        setMessage({ type: "error", text: data.error || "Update failed" });
      }
    } catch (err) {
      setMessage({ type: "error", text: "Network error occurred." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass p-8 rounded-3xl border border-slate-800 mb-12 overflow-hidden relative">
      <div className="absolute left-0 bottom-0 w-32 h-32 bg-primary/5 blur-[50px] -z-10" />

      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center border border-primary/20">
          <User className="text-primary w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xl font-orbitron font-bold text-white uppercase tracking-tight">Account <span className="text-primary">Settings</span></h2>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Manage your security and credentials</p>
        </div>
      </div>

      <form onSubmit={handleUpdate} className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Email */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">Change Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="email"
                placeholder="New email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-900/50 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none text-white transition-all"
              />
            </div>
            <p className="text-[9px] text-slate-500 mt-2 px-1 italic">This will also update your Pterodactyl Panel login email.</p>
          </div>
        </div>

        {/* Password */}
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2 px-1">
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Change Account Password</label>
              <button
                type="button"
                onClick={generatePassword}
                title="Auto-generate a strong password"
                className="flex items-center gap-1 text-[10px] font-bold text-primary/80 hover:text-primary transition-colors uppercase tracking-wider"
              >
                <Wand2 className="w-3 h-3" />
                Auto Generate
              </button>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="New strong password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-900/50 border border-slate-800 rounded-xl py-3 pl-10 pr-20 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none text-white transition-all font-mono"
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                {/* Copy */}
                <button
                  type="button"
                  onClick={copyPassword}
                  title="Copy password"
                  disabled={!password}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-primary hover:bg-primary/10 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
                {/* Show / Hide */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  title={showPassword ? "Hide password" : "Show password"}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-primary hover:bg-primary/10 transition-all"
                >
                  {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
            <div className="mt-2 flex items-center gap-2 px-1">
              <div className="w-1.5 h-1.5 rounded-full bg-primary/40" />
              <p className="text-[9px] text-slate-500 italic uppercase tracking-tighter">Min 8 chars, 1 Upper, 1 Lower, 1 Number required.</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="md:col-span-2 flex flex-col sm:flex-row items-center justify-between gap-6 pt-4 border-t border-slate-800/50">
          <div className="flex-1">
            {message.text && (
              <div className={`flex items-center gap-2 p-3 rounded-xl text-xs font-medium border animate-in fade-in slide-in-from-left duration-300 ${message.type === "success" ? "bg-green-500/10 border-green-500/20 text-green-400" : "bg-red-500/10 border-red-500/20 text-red-400"}`}>
                {message.type === "success" ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                {message.text}
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto px-8 py-3 bg-primary hover:bg-primary-dark text-slate-900 font-bold rounded-xl flex items-center justify-center gap-2 transition-all border-glow disabled:opacity-50 min-w-[200px]"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {loading ? "Updating..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}

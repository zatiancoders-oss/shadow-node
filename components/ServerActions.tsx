"use client";

import { useState } from "react";
import { Trash2, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ServerActions({ serverId }: { serverId: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to completely delete this server? This action is permanent and destroys all data.")) return;
    
    setLoading(true);
    try {
      const res = await fetch(`/api/servers/${serverId}`, {
        method: "DELETE"
      });
      if (!res.ok) throw new Error("Failed to delete server");
      router.refresh();
    } catch (err: any) {
      alert(err.message);
      setLoading(false);
    }
  };

  return (
    <button 
      onClick={handleDelete}
      disabled={loading}
      className="p-3 bg-red-500/10 hover:bg-red-500 hover:text-white text-red-400 rounded-xl transition-all disabled:opacity-50"
      title="Delete Server"
    >
      {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Trash2 className="w-5 h-5" />}
    </button>
  );
}

"use client";

import { Cpu, Database, HardDrive, Activity } from "lucide-react";

interface ResourceUsageProps {
  used: {
    cpu: number;
    memory: number;
    disk: number;
    databases: number;
    backups: number;
    allocations: number;
  };
  limits: {
    cpu: number;
    memory: number;
    disk: number;
    databases: number;
    backups: number;
    allocations: number;
  };
}

export default function ResourceUsage({ used, limits }: ResourceUsageProps) {
  const resources = [
    {
      name: "CPU Power",
      icon: Cpu,
      used: used.cpu,
      limit: limits.cpu,
      unit: "%",
      color: "from-blue-500 to-cyan-400",
    },
    {
      name: "RAM Memory",
      icon: Database,
      used: used.memory,
      limit: limits.memory,
      unit: "MB",
      color: "from-purple-500 to-pink-400",
    },
    {
      name: "Disk NVMe",
      icon: HardDrive,
      used: used.disk,
      limit: limits.disk,
      unit: "MB",
      color: "from-amber-500 to-orange-400",
    },
    {
      name: "Databases",
      icon: Database,
      used: used.databases,
      limit: limits.databases,
      unit: "",
      color: "from-green-500 to-emerald-400",
    },
    {
      name: "Backups",
      icon: Database, // Using Database icon as a placeholder if no better one
      used: used.backups,
      limit: limits.backups,
      unit: "",
      color: "from-indigo-500 to-blue-400",
    },
    {
      name: "Allocations",
      icon: Activity,
      used: used.allocations,
      limit: limits.allocations,
      unit: "",
      color: "from-red-500 to-rose-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12">
      {resources.map((res) => {
        const percentage = res.limit > 0 ? Math.min((res.used / res.limit) * 100, 100) : 0;
        return (
          <div key={res.name} className="glass p-6 rounded-2xl border border-slate-800 relative overflow-hidden group">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-gradient-to-br ${res.color} bg-opacity-10`}>
                  <res.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-slate-300 font-bold">{res.name}</h3>
              </div>
              <span className="text-xs font-mono text-slate-500">
                {res.used} / {res.limit} {res.unit}
              </span>
            </div>
            
            <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className={`h-full bg-gradient-to-r ${res.color} transition-all duration-500`}
                style={{ width: `${percentage}%` }}
              />
            </div>
            
            <div className="mt-2 flex justify-between items-center">
              <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Usage</span>
              <span className={`text-xs font-bold ${percentage > 90 ? 'text-red-400' : 'text-slate-300'}`}>
                {percentage.toFixed(1)}%
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

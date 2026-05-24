"use client";

import { 
  Search, 
  Filter, 
  Download,
  Smartphone,
  ShieldCheck,
  Zap,
  AlertCircle
} from "lucide-react";

const logs = [
  { id: "LOG-5201", user: "TechFix Pro", action: "FRP Bypass", device: "Samsung Galaxy S23", status: "Success", time: "2 mins ago" },
  { id: "LOG-5200", user: "UnlockMaster", action: "Bootloader Unlock", device: "Xiaomi Mi 11", status: "Success", time: "15 mins ago" },
  { id: "LOG-5199", user: "sarah@resistance.com", action: "FRP Bypass", device: "Pixel 7 Pro", status: "Success", time: "22 mins ago" },
  { id: "LOG-5198", user: "TechFix Pro", action: "IMEI Repair", device: "OPPO Reno 8", status: "Failed", time: "1 hour ago" },
  { id: "LOG-5197", user: "it@globalsolutions.com", action: "Firmware Flash", device: "Samsung Note 20", status: "Success", time: "3 hours ago" },
  { id: "LOG-5196", user: "UnlockMaster", action: "FRP Bypass", device: "Vivo V27", status: "Success", time: "4 hours ago" },
];

export default function AdminLogsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Global Operation Logs</h1>
          <p className="text-zinc-500">Monitor all device operations across the entire system.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm font-bold hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all">
          <Download className="h-4 w-4" />
          Export All Logs
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
          <input 
            type="text" 
            placeholder="Search by user, device, or log ID..."
            className="w-full pl-10 pr-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl outline-none focus:ring-2 focus:ring-blue-600 transition-all"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm font-medium">
          <Filter className="h-4 w-4" />
          Filter by Status
        </button>
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">User</th>
                <th className="px-6 py-4 font-semibold">Operation</th>
                <th className="px-6 py-4 font-semibold">Device</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition-colors text-sm">
                  <td className="px-6 py-4 font-medium text-zinc-900 dark:text-white">
                    {log.user}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       {log.action === "FRP Bypass" && <ShieldCheck className="h-3.5 w-3.5 text-blue-600" />}
                       {log.action === "Bootloader Unlock" && <Zap className="h-3.5 w-3.5 text-orange-500" />}
                       {log.action === "Firmware Flash" && <Smartphone className="h-3.5 w-3.5 text-purple-500" />}
                       {log.action === "IMEI Repair" && <AlertCircle className="h-3.5 w-3.5 text-red-500" />}
                       {log.action}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">
                    {log.device}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                      log.status === "Success" 
                      ? "bg-green-50 text-green-600 dark:bg-green-900/20" 
                      : "bg-red-50 text-red-600 dark:bg-red-900/20"
                    }`}>
                      {log.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-zinc-500">
                    {log.time}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

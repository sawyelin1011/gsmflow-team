"use client";

import { Download, Monitor, Shield, Zap, Clock, ChevronRight } from "lucide-react";

const versions = [
  { 
    version: "1.0.4", 
    date: "May 12, 2024", 
    type: "Latest",
    changelog: [
      "Added support for Samsung S24 Series FRP Bypass",
      "Fixed connection issues with Qualcomm EDL mode",
      "Enhanced IMEI repair stability for MTK devices",
      "UI/UX improvements and bug fixes"
    ]
  },
  { 
    version: "1.0.3", 
    date: "April 28, 2024", 
    type: "Stable",
    changelog: [
      "New Xiaomi Bootloader Unlock tool",
      "Added multi-brand network unlocking",
      "Security patches for secure gateway communication"
    ]
  },
  { 
    version: "1.0.2", 
    date: "April 15, 2024", 
    type: "Stable",
    changelog: [
      "Initial public release",
      "Support for 200+ Android models",
      "One-click flashing engine implemented"
    ]
  }
];

export default function DownloadsPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <div className="flex flex-col md:flex-row gap-8 items-center bg-blue-600 rounded-3xl p-8 md:p-12 text-white overflow-hidden relative">
        <div className="relative z-10 space-y-6 flex-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full text-xs font-bold uppercase tracking-wider">
            Current Version: v1.0.4
          </div>
          <h1 className="text-4xl font-extrabold">Download GSMFLOW Desktop</h1>
          <p className="text-blue-100 text-lg max-w-xl">
            Get the professional tool for technicians. Our desktop client provides direct hardware access for reliable unlocking and flashing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button className="flex items-center justify-center gap-3 px-8 py-4 bg-white text-blue-600 rounded-2xl font-bold text-lg hover:bg-blue-50 transition-all shadow-xl shadow-blue-900/20">
              <Download className="h-6 w-6" />
              Download for Windows
            </button>
            <div className="flex items-center gap-2 px-4 py-2 text-sm text-blue-200">
              <Monitor className="h-4 w-4" />
              Windows 10/11 (64-bit)
            </div>
          </div>
        </div>
        <div className="hidden lg:block relative">
           <div className="w-64 h-64 bg-white/10 rounded-full blur-3xl absolute -right-20 -top-20" />
           <div className="w-48 h-48 bg-white/10 rounded-full blur-2xl absolute -left-10 -bottom-10" />
           <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 w-80 shadow-2xl">
              <div className="h-4 w-full bg-white/20 rounded mb-4" />
              <div className="space-y-2">
                 <div className="h-2 w-3/4 bg-white/20 rounded" />
                 <div className="h-2 w-1/2 bg-white/20 rounded" />
                 <div className="h-2 w-5/6 bg-white/20 rounded" />
              </div>
              <div className="mt-8 flex justify-end">
                 <div className="h-8 w-24 bg-white rounded-lg" />
              </div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: Shield, title: "Secure", desc: "Encrypted low-level access" },
          { icon: Zap, title: "Fast", desc: "Proprietary flashing protocols" },
          { icon: Clock, title: "Updated", desc: "Weekly support additions" },
        ].map((item, i) => (
          <div key={i} className="p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex flex-col items-center text-center">
            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl mb-4">
              <item.icon className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="font-bold text-zinc-900 dark:text-white">{item.title}</h3>
            <p className="text-sm text-zinc-500">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Version History</h2>
        <div className="space-y-4">
          {versions.map((v, i) => (
            <div key={i} className="p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 group hover:border-blue-500 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-white">v{v.version}</h3>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                      v.type === "Latest" ? "bg-blue-600 text-white" : "bg-zinc-100 text-zinc-500 dark:bg-zinc-800"
                    }`}>
                      {v.type}
                    </span>
                  </div>
                  <div className="text-sm text-zinc-500">{v.date}</div>
                </div>
                <button className="p-2 text-zinc-400 hover:text-blue-600 transition-colors">
                   <Download className="h-5 w-5" />
                </button>
              </div>
              <ul className="space-y-2">
                {v.changelog.map((log, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                    <div className="h-1 w-1 bg-blue-600 rounded-full" />
                    {log}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

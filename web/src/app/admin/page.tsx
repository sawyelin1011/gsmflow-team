"use client";

import { 
  Users, 
  Activity, 
  CreditCard, 
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  ShieldCheck,
  AlertTriangle
} from "lucide-react";

const stats = [
  { name: "Total Users", value: "1,248", change: "+12%", changeType: "increase", icon: Users },
  { name: "Total Revenue", value: "$45,200", change: "+8%", changeType: "increase", icon: CreditCard },
  { name: "Operations Today", value: "312", change: "+24%", changeType: "increase", icon: Activity },
  { name: "Success Rate", value: "99.1%", change: "-0.2%", changeType: "decrease", icon: ShieldCheck },
];

export default function AdminPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Global Overview</h1>
        <p className="text-zinc-500">Monitor system performance and user activity.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <stat.icon className="h-6 w-6 text-blue-600" />
              </div>
              <span className={`flex items-center text-xs font-bold px-2 py-1 rounded-full ${
                stat.changeType === "increase" ? "bg-green-50 text-green-600 dark:bg-green-900/20" : "bg-red-50 text-red-600 dark:bg-red-900/20"
              }`}>
                {stat.changeType === "increase" ? <ArrowUpRight className="h-3 w-3 mr-1" /> : <ArrowDownRight className="h-3 w-3 mr-1" />}
                {stat.change}
              </span>
            </div>
            <div className="text-sm text-zinc-500 font-medium">{stat.name}</div>
            <div className="text-2xl font-bold text-zinc-900 dark:text-white">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 shadow-sm">
           <h3 className="font-bold text-zinc-900 dark:text-white mb-6">Recent User Signups</h3>
           <div className="space-y-4">
              {[
                { name: "TechFix Pro", email: "contact@techfix.pro", date: "2 mins ago" },
                { name: "UnlockMaster", email: "info@unlockmaster.net", date: "15 mins ago" },
                { name: "Global Solutions", email: "it@globalsolutions.com", date: "1 hour ago" },
                { name: "John Smith", email: "john.smith@gmail.com", date: "3 hours ago" },
              ].map((user, i) => (
                <div key={i} className="flex items-center justify-between p-3 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 rounded-xl transition-colors">
                   <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center font-bold text-zinc-500">{user.name[0]}</div>
                      <div>
                         <div className="text-sm font-bold text-zinc-900 dark:text-white">{user.name}</div>
                         <div className="text-xs text-zinc-500">{user.email}</div>
                      </div>
                   </div>
                   <div className="text-xs text-zinc-400">{user.date}</div>
                </div>
              ))}
           </div>
           <button className="w-full mt-6 py-2 text-sm font-bold text-blue-600 hover:underline">View All Users</button>
        </div>

        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 shadow-sm">
           <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-zinc-900 dark:text-white">System Alerts</h3>
              <span className="text-[10px] bg-red-100 text-red-600 px-2 py-0.5 rounded font-bold uppercase tracking-widest flex items-center gap-1">
                 <AlertTriangle className="h-3 w-3" /> 2 Critical
              </span>
           </div>
           <div className="space-y-4">
              {[
                { type: "critical", msg: "Unusual activity detected from IP 192.168.1.105", time: "5 mins ago" },
                { type: "warning", msg: "Credit balance low for user 'UnlockMaster'", time: "22 mins ago" },
                { type: "info", msg: "Update Server: v1.0.5 ready for deployment", time: "1 hour ago" },
                { type: "critical", msg: "Database connection spike (85% capacity)", time: "2 hours ago" },
              ].map((alert, i) => (
                <div key={i} className={`p-4 rounded-xl border ${
                  alert.type === 'critical' ? 'bg-red-50 border-red-100 dark:bg-red-900/10 dark:border-red-900/20' : 'bg-zinc-50 border-zinc-100 dark:bg-zinc-800/50 dark:border-zinc-800'
                }`}>
                   <div className="flex justify-between items-start mb-1">
                      <div className={`text-xs font-bold uppercase tracking-wider ${
                        alert.type === 'critical' ? 'text-red-600' : 'text-zinc-500'
                      }`}>{alert.type}</div>
                      <div className="text-[10px] text-zinc-400 font-medium">{alert.time}</div>
                   </div>
                   <div className="text-sm text-zinc-700 dark:text-zinc-300">{alert.msg}</div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}

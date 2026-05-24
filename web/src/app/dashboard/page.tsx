import { 
  ShieldCheck, 
  Smartphone, 
  TrendingUp, 
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  CreditCard,
  History,
  Zap,
  ChevronRight
} from "lucide-react";
import Link from "next/link";

const stats = [
  { name: "Total Credits", value: "120", change: "+50", changeType: "increase", icon: CreditCard },
  { name: "Devices Unlocked", value: "24", change: "+4", changeType: "increase", icon: Smartphone },
  { name: "Success Rate", value: "98.5%", change: "+0.5%", changeType: "increase", icon: ShieldCheck },
  { name: "Support Tickets", value: "0", change: "Active", changeType: "neutral", icon: Clock },
];

const recentActivity = [
  { id: 1, action: "FRP Bypass", device: "Samsung Galaxy S23", time: "2 hours ago", status: "Success", cost: "5 Credits" },
  { id: 2, action: "Bootloader Unlock", device: "Xiaomi Mi 11", time: "5 hours ago", status: "Success", cost: "2 Credits" },
  { id: 3, action: "IMEI Repair", device: "OPPO Reno 8", time: "1 day ago", status: "Failed", cost: "0 Credits" },
  { id: 4, action: "Credit Purchase", device: "Payment: Stripe", time: "2 days ago", status: "Completed", cost: "+50 Credits" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Welcome back, John!</h1>
          <p className="text-zinc-500 text-sm mt-1">Manage your account and monitor your device operations.</p>
        </div>
        <Link href="/dashboard/credits" className="px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-700 transition-all flex items-center gap-2">
           <Zap className="h-4 w-4" />
           Quick Top-up
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm group hover:border-blue-500 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg group-hover:bg-blue-600 transition-colors">
                <stat.icon className="h-6 w-6 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <span className={`flex items-center text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                stat.changeType === "increase" ? "bg-green-50 text-green-600 dark:bg-green-900/20" : 
                stat.changeType === "neutral" ? "bg-blue-50 text-blue-600 dark:bg-blue-900/20" : "bg-red-50 text-red-600"
              }`}>
                {stat.changeType === "increase" && <ArrowUpRight className="h-3 w-3 mr-1" />}
                {stat.change}
              </span>
            </div>
            <div className="text-sm text-zinc-500 font-medium">{stat.name}</div>
            <div className="text-2xl font-bold text-zinc-900 dark:text-white">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-center">
              <h3 className="font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                <History className="h-5 w-5 text-zinc-400" />
                Recent Operations
              </h3>
              <Link href="/dashboard/transactions" className="text-xs text-blue-600 font-bold hover:underline">View All History</Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 text-[10px] uppercase tracking-wider">
                    <th className="px-6 py-4 font-semibold">Action</th>
                    <th className="px-6 py-4 font-semibold">Device / Source</th>
                    <th className="px-6 py-4 font-semibold text-right">Cost</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                  {recentActivity.map((item) => (
                    <tr key={item.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-medium text-zinc-900 dark:text-white text-sm">{item.action}</div>
                        <div className="text-xs text-zinc-500">{item.time}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-zinc-600 dark:text-zinc-400">{item.device}</div>
                        <div className={`text-[10px] font-bold ${item.status === 'Success' || item.status === 'Completed' ? 'text-green-600' : 'text-red-600'}`}>{item.status}</div>
                      </td>
                      <td className="px-6 py-4 text-right text-sm font-bold text-zinc-900 dark:text-white">{item.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="p-6 bg-zinc-900 rounded-2xl text-white flex flex-col md:flex-row justify-between items-center gap-6 overflow-hidden relative">
             <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600 rounded-full blur-3xl -mr-16 -mt-16 opacity-50" />
             <div className="space-y-2 relative z-10">
                <h3 className="text-xl font-bold">New Update Available!</h3>
                <p className="text-zinc-400 text-sm">Version 1.0.5 is out now with support for Samsung S24 Series.</p>
             </div>
             <Link href="/dashboard/downloads" className="relative z-10 px-6 py-3 bg-white text-zinc-900 rounded-xl font-bold hover:bg-zinc-100 transition-all">
                Download Now
             </Link>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white shadow-xl flex flex-col justify-between h-[320px]">
            <div>
              <h3 className="text-2xl font-bold mb-2">Buy More Credits</h3>
              <p className="text-blue-100 text-sm mb-6 leading-relaxed">Running low? Recharge your account to keep unlocking devices without interruption.</p>
            </div>
            <div>
              <div className="text-4xl font-extrabold mb-6">$0.80 <span className="text-sm font-normal text-blue-200">/ credit</span></div>
              <Link href="/dashboard/credits" className="w-full block text-center bg-white text-blue-600 font-bold py-4 rounded-xl hover:bg-blue-50 transition-colors">
                Buy Credits Now
              </Link>
            </div>
          </div>

          <div className="p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
             <h4 className="text-sm font-bold text-zinc-900 dark:text-white mb-4">Quick Links</h4>
             <ul className="space-y-3">
                <li>
                   <Link href="/dashboard/profile" className="flex items-center justify-between group p-2 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-lg transition-all">
                      <span className="text-sm text-zinc-600 dark:text-zinc-400">Account Settings</span>
                      <ChevronRight className="h-4 w-4 text-zinc-300 group-hover:text-blue-600 transition-colors" />
                   </Link>
                </li>
                <li>
                   <Link href="/dashboard/downloads" className="flex items-center justify-between group p-2 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-lg transition-all">
                      <span className="text-sm text-zinc-600 dark:text-zinc-400">Download Drivers</span>
                      <ChevronRight className="h-4 w-4 text-zinc-300 group-hover:text-blue-600 transition-colors" />
                   </Link>
                </li>
                <li>
                   <a href="#" className="flex items-center justify-between group p-2 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-lg transition-all">
                      <span className="text-sm text-zinc-600 dark:text-zinc-400">Knowledge Base</span>
                      <ChevronRight className="h-4 w-4 text-zinc-300 group-hover:text-blue-600 transition-colors" />
                   </a>
                </li>
             </ul>
          </div>
        </div>
      </div>
    </div>
  );
}


"use client";

import { 
  ArrowDownCircle, 
  ArrowUpCircle, 
  Search, 
  Filter,
  Download
} from "lucide-react";

const transactions = [
  { id: "TX-9482", type: "topup", description: "Credit Purchase - Professional Plan", amount: "+120 Credits", price: "$99.00", date: "May 15, 2024", status: "Completed" },
  { id: "TX-9481", type: "usage", description: "FRP Bypass - Samsung S23 (IMEI: 3524...)", amount: "-5 Credits", price: "-", date: "May 14, 2024", status: "Completed" },
  { id: "TX-9480", type: "usage", description: "Bootloader Unlock - Xiaomi Mi 11", amount: "-2 Credits", price: "-", date: "May 14, 2024", status: "Completed" },
  { id: "TX-9479", type: "usage", description: "IMEI Repair - OPPO Reno 8", amount: "0 Credits", price: "-", date: "May 13, 2024", status: "Failed" },
  { id: "TX-9478", type: "topup", description: "Credit Purchase - Starter Plan", amount: "+50 Credits", price: "$49.00", date: "May 10, 2024", status: "Completed" },
  { id: "TX-9477", type: "usage", description: "FRP Bypass - Pixel 7 Pro", amount: "-5 Credits", price: "-", date: "May 09, 2024", status: "Completed" },
];

export default function TransactionsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Transaction History</h1>
          <p className="text-zinc-500">View and manage your credit history and usage logs.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm font-bold hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all">
          <Download className="h-4 w-4" />
          Export CSV
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
          <input 
            type="text" 
            placeholder="Search transactions..."
            className="w-full pl-10 pr-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl outline-none focus:ring-2 focus:ring-blue-600 transition-all"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm font-medium">
          <Filter className="h-4 w-4" />
          Filter
        </button>
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">Description</th>
                <th className="px-6 py-4 font-semibold">Type</th>
                <th className="px-6 py-4 font-semibold">Amount</th>
                <th className="px-6 py-4 font-semibold">Price</th>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {transactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-zinc-900 dark:text-white">{tx.description}</div>
                    <div className="text-xs text-zinc-400">{tx.id}</div>
                  </td>
                  <td className="px-6 py-4">
                    {tx.type === "topup" ? (
                      <span className="flex items-center gap-1.5 text-xs font-bold text-green-600">
                        <ArrowUpCircle className="h-3.5 w-3.5" />
                        Top-up
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5 text-xs font-bold text-blue-600">
                        <ArrowDownCircle className="h-3.5 w-3.5" />
                        Usage
                      </span>
                    )}
                  </td>
                  <td className={`px-6 py-4 text-sm font-bold ${tx.amount.startsWith("+") ? "text-green-600" : "text-zinc-900 dark:text-white"}`}>
                    {tx.amount}
                  </td>
                  <td className="px-6 py-4 text-sm text-zinc-600 dark:text-zinc-400">
                    {tx.price}
                  </td>
                  <td className="px-6 py-4 text-sm text-zinc-500">
                    {tx.date}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                      tx.status === "Completed" 
                      ? "bg-green-50 text-green-600 dark:bg-green-900/20" 
                      : "bg-red-50 text-red-600 dark:bg-red-900/20"
                    }`}>
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 flex justify-between items-center text-sm text-zinc-500">
          <span>Showing 6 of 24 transactions</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-zinc-200 dark:border-zinc-800 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 disabled:opacity-50" disabled>Previous</button>
            <button className="px-3 py-1 border border-zinc-200 dark:border-zinc-800 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}

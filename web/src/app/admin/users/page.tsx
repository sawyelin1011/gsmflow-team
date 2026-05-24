"use client";

import { 
  Search, 
  Filter, 
  MoreVertical, 
  UserPlus,
  CreditCard,
  Edit2,
  Trash2
} from "lucide-react";

const users = [
  { id: 1, name: "TechFix Pro", email: "contact@techfix.pro", balance: "150", plan: "Professional", joined: "Jan 12, 2024", status: "Active" },
  { id: 2, name: "UnlockMaster", email: "info@unlockmaster.net", balance: "12", plan: "Starter", joined: "Feb 05, 2024", status: "Active" },
  { id: 3, name: "Global Solutions", email: "it@globalsolutions.com", balance: "850", plan: "Enterprise", joined: "Mar 20, 2024", status: "Active" },
  { id: 4, name: "John Smith", email: "john.smith@gmail.com", balance: "0", plan: "None", joined: "May 01, 2024", status: "Suspended" },
  { id: 5, name: "Sarah Connor", email: "sarah@resistance.com", balance: "45", plan: "Starter", joined: "May 10, 2024", status: "Active" },
];

export default function AdminUsersPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Users Management</h1>
          <p className="text-zinc-500">Manage all registered users and their account balances.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all">
          <UserPlus className="h-4 w-4" />
          Add New User
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
          <input 
            type="text" 
            placeholder="Search by name, email or ID..."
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
                <th className="px-6 py-4 font-semibold">User</th>
                <th className="px-6 py-4 font-semibold">Plan</th>
                <th className="px-6 py-4 font-semibold">Balance</th>
                <th className="px-6 py-4 font-semibold">Joined</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                       <div className="h-10 w-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center font-bold text-zinc-500">
                         {user.name[0]}
                       </div>
                       <div>
                         <div className="text-sm font-medium text-zinc-900 dark:text-white">{user.name}</div>
                         <div className="text-xs text-zinc-500">{user.email}</div>
                       </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400 px-2 py-1 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
                      {user.plan}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-sm font-bold text-zinc-900 dark:text-white">
                      <CreditCard className="h-3.5 w-3.5 text-blue-600" />
                      {user.balance}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-zinc-500">
                    {user.joined}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                      user.status === "Active" 
                      ? "bg-green-50 text-green-600 dark:bg-green-900/20" 
                      : "bg-red-50 text-red-600 dark:bg-red-900/20"
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                       <button className="p-2 text-zinc-400 hover:text-blue-600 transition-colors" title="Edit Balance">
                          <Edit2 className="h-4 w-4" />
                       </button>
                       <button className="p-2 text-zinc-400 hover:text-red-600 transition-colors" title="Suspend User">
                          <Trash2 className="h-4 w-4" />
                       </button>
                       <button className="p-2 text-zinc-400 hover:text-zinc-600 transition-colors">
                          <MoreVertical className="h-4 w-4" />
                       </button>
                    </div>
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

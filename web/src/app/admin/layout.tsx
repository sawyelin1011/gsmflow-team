"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Users, 
  Activity, 
  Settings, 
  LogOut,
  ShieldAlert,
  BarChart3,
  ChevronLeft
} from "lucide-react";
import { cn } from "@/lib/utils";

const adminMenuItems = [
  { name: "Overview", icon: BarChart3, href: "/admin" },
  { name: "Users Management", icon: Users, href: "/admin/users" },
  { name: "Global Logs", icon: Activity, href: "/admin/logs" },
  { name: "System Settings", icon: Settings, href: "/admin/settings" },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-black">
      {/* Admin Sidebar */}
      <div className="flex flex-col w-64 bg-zinc-900 text-white h-screen sticky top-0">
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-8 w-8 text-blue-500" />
            <span className="text-xl font-bold tracking-tight">ADMIN PANEL</span>
          </div>
        </div>

        <nav className="flex-1 px-4 mt-4 space-y-1">
          {adminMenuItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-colors",
                pathname === item.href
                  ? "bg-blue-600 text-white"
                  : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-zinc-800">
          <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-zinc-400 hover:text-white transition-colors">
            <ChevronLeft className="h-5 w-5" />
            Back to Dashboard
          </Link>
          <button className="flex items-center gap-3 px-4 py-3 w-full text-sm font-medium text-red-400 hover:bg-red-900/20 rounded-xl transition-colors">
            <LogOut className="h-5 w-5" />
            Logout
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        <header className="h-16 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-between px-8 sticky top-0 z-10">
          <h2 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider">Admin Dashboard</h2>
          <div className="flex items-center gap-4">
             <div className="flex flex-col items-end">
                <span className="text-sm font-bold text-zinc-900 dark:text-white">Admin User</span>
                <span className="text-[10px] bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 px-2 py-0.5 rounded font-bold uppercase tracking-widest">System Owner</span>
             </div>
             <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white">
                <span className="text-sm font-bold">AD</span>
             </div>
          </div>
        </header>
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

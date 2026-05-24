"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-zinc-200 dark:bg-black/80 dark:border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <Cpu className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white">GSMFLOW</span>
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link href="/#features" className="text-zinc-600 hover:text-blue-600 dark:text-zinc-400 dark:hover:text-blue-400 transition-colors">Features</Link>
              <Link href="/#pricing" className="text-zinc-600 hover:text-blue-600 dark:text-zinc-400 dark:hover:text-blue-400 transition-colors">Pricing</Link>
              <Link href="/download" className="text-zinc-600 hover:text-blue-600 dark:text-zinc-400 dark:hover:text-blue-400 transition-colors">Download</Link>
              <Link href="/login" className="px-4 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors">Login</Link>
            </div>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-zinc-600 dark:text-zinc-400 p-2">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={cn("md:hidden", isOpen ? "block" : "hidden")}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white dark:bg-black border-b border-zinc-200 dark:border-zinc-800">
          <Link href="/#features" className="block px-3 py-2 text-zinc-600 dark:text-zinc-400 hover:text-blue-600" onClick={() => setIsOpen(false)}>Features</Link>
          <Link href="/#pricing" className="block px-3 py-2 text-zinc-600 dark:text-zinc-400 hover:text-blue-600" onClick={() => setIsOpen(false)}>Pricing</Link>
          <Link href="/download" className="block px-3 py-2 text-zinc-600 dark:text-zinc-400 hover:text-blue-600" onClick={() => setIsOpen(false)}>Download</Link>
          <Link href="/login" className="block px-3 py-2 text-blue-600 font-medium" onClick={() => setIsOpen(false)}>Login</Link>
        </div>
      </div>
    </nav>
  );
}

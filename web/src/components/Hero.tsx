"use client";

import { motion } from "framer-motion";
import { ArrowRight, Shield, Zap, Smartphone } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl md:text-7xl font-extrabold text-zinc-900 dark:text-white mb-6">
              Unlock the Full Power of Your <span className="text-blue-600">GSM Devices</span>
            </h1>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-10 max-w-2xl mx-auto">
              Professional-grade unlocking, flashing, and repairing tool for Android and iPhone. 
              The ultimate solution for technicians and business owners.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/download" className="flex items-center justify-center px-8 py-4 bg-blue-600 text-white rounded-full font-bold text-lg hover:bg-blue-700 transition-all transform hover:scale-105">
                Download Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link href="/#pricing" className="flex items-center justify-center px-8 py-4 bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-white rounded-full font-bold text-lg hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-all">
                View Pricing
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-16 relative"
          >
            <div className="relative mx-auto max-w-4xl rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden bg-white dark:bg-black p-2">
              <div className="bg-zinc-100 dark:bg-zinc-900 rounded-xl aspect-video flex items-center justify-center">
                 <span className="text-zinc-400">Desktop App Preview Placeholder</span>
              </div>
            </div>
            
            {/* Floating Stats */}
            <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 flex gap-8 bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-xl border border-zinc-100 dark:border-zinc-800 hidden md:flex">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">10k+</div>
                <div className="text-sm text-zinc-500">Active Users</div>
              </div>
              <div className="w-px bg-zinc-200 dark:bg-zinc-800" />
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">500+</div>
                <div className="text-sm text-zinc-500">Models Supported</div>
              </div>
              <div className="w-px bg-zinc-200 dark:bg-zinc-800" />
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">99.9%</div>
                <div className="text-sm text-zinc-500">Success Rate</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

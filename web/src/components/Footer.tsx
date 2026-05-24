import { Cpu, Globe, Mail, MessageSquare } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-black border-t border-zinc-200 dark:border-zinc-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <Cpu className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white">GSMFLOW</span>
            </Link>
            <p className="text-zinc-500 dark:text-zinc-400 mb-6">
              The professional tool for GSM technicians worldwide. Fast, reliable, and secure.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-zinc-400 hover:text-blue-600 transition-colors"><Globe className="h-5 w-5" /></a>
              <a href="#" className="text-zinc-400 hover:text-blue-600 transition-colors"><Mail className="h-5 w-5" /></a>
              <a href="#" className="text-zinc-400 hover:text-blue-600 transition-colors"><MessageSquare className="h-5 w-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-zinc-900 dark:text-white mb-6 uppercase text-xs tracking-widest">Product</h4>
            <ul className="space-y-4">
              <li><Link href="/#features" className="text-zinc-500 hover:text-blue-600 transition-colors">Features</Link></li>
              <li><Link href="/download" className="text-zinc-500 hover:text-blue-600 transition-colors">Download</Link></li>
              <li><Link href="/#pricing" className="text-zinc-500 hover:text-blue-600 transition-colors">Pricing</Link></li>
              <li><Link href="/docs" className="text-zinc-500 hover:text-blue-600 transition-colors">Documentation</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-zinc-900 dark:text-white mb-6 uppercase text-xs tracking-widest">Company</h4>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-zinc-500 hover:text-blue-600 transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-zinc-500 hover:text-blue-600 transition-colors">Contact</Link></li>
              <li><Link href="/blog" className="text-zinc-500 hover:text-blue-600 transition-colors">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-zinc-900 dark:text-white mb-6 uppercase text-xs tracking-widest">Legal</h4>
            <ul className="space-y-4">
              <li><Link href="/privacy" className="text-zinc-500 hover:text-blue-600 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-zinc-500 hover:text-blue-600 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-zinc-100 dark:border-zinc-900 text-center text-zinc-500 text-sm">
          <p>© {new Date().getFullYear()} GSMFLOW. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

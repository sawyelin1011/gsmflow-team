import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Download, Monitor, Shield, Zap, Check } from "lucide-react";

export default function DownloadPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <Navbar />
      <main className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-5xl font-bold text-zinc-900 dark:text-white mb-6">
                Get the GSMFLOW <span className="text-blue-600">Desktop App</span>
              </h1>
              <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-10 leading-relaxed">
                Experience the full power of GSMFLOW with our native Windows application. 
                Optimized for low-level device communication and high-speed operations.
              </p>
              
              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-blue-600">
                    <Shield className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-zinc-900 dark:text-white">Secure Communication</h3>
                    <p className="text-zinc-500">TLS 1.3 and HMAC request signing for every operation.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-blue-600">
                    <Zap className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-zinc-900 dark:text-white">One-Click Tools</h3>
                    <p className="text-zinc-500">Automated workflows for FRP bypass and flashing.</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex items-center justify-center gap-3 px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/25">
                  <Download className="h-6 w-6" />
                  Download for Windows
                </button>
                <div className="flex items-center gap-2 px-4 py-2 text-sm text-zinc-500">
                  <Monitor className="h-4 w-4" />
                  v1.0.4 (Latest) • Windows 10/11
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-blue-600/10 to-blue-800/10 rounded-full absolute -inset-10 blur-3xl" />
              <div className="relative bg-zinc-100 dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 p-4 shadow-2xl">
                 <div className="bg-white dark:bg-black rounded-2xl aspect-video overflow-hidden border border-zinc-100 dark:border-zinc-800 flex items-center justify-center">
                    <span className="text-zinc-400 font-medium">Desktop App UI Screenshot</span>
                 </div>
                 <div className="mt-4 flex gap-2">
                    <div className="h-2 w-2 rounded-full bg-red-500" />
                    <div className="h-2 w-2 rounded-full bg-yellow-500" />
                    <div className="h-2 w-2 rounded-full bg-green-500" />
                 </div>
              </div>
            </div>
          </div>

          <div className="mt-32">
             <h2 className="text-3xl font-bold text-center mb-16">System Requirements</h2>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { name: "OS", value: "Windows 10 or 11 (64-bit)" },
                  { name: "RAM", value: "4GB Minimum (8GB Recommended)" },
                  { name: "Storage", value: "500MB Free Space" },
                  { name: "USB", value: "USB 2.0/3.0 Support" },
                  { name: "Internet", value: "Stable connection required" },
                  { name: "Drivers", value: "Proper device drivers installed" },
                ].map((req, i) => (
                  <div key={i} className="p-6 bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-800 flex justify-between items-center">
                    <span className="font-bold text-zinc-900 dark:text-white">{req.name}</span>
                    <span className="text-zinc-500">{req.value}</span>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

import { Shield, Zap, Smartphone, RefreshCw, Lock, Cpu } from "lucide-react";

const features = [
  {
    name: "Fast FRP Bypass",
    description: "Remove Factory Reset Protection from major Android brands in seconds.",
    icon: Shield,
  },
  {
    name: "Bootloader Unlocking",
    description: "Secure and easy bootloader unlocking for advanced device management.",
    icon: Lock,
  },
  {
    name: "One-Click Flashing",
    description: "High-speed firmware flashing for Samsung, Xiaomi, MTK, and Qualcomm.",
    icon: Zap,
  },
  {
    name: "IMEI Repair",
    description: "Professional tools for IMEI repair and network unlocking operations.",
    icon: Cpu,
  },
  {
    name: "Multi-Brand Support",
    description: "Comprehensive support for Samsung, Xiaomi, OPPO, VIVO, and more.",
    icon: Smartphone,
  },
  {
    name: "Auto-Updates",
    description: "Always stay updated with the latest protocols and device support.",
    icon: RefreshCw,
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-zinc-50 dark:bg-zinc-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
            Everything You Need to Fix Devices
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            GSMFLOW provides a comprehensive suite of tools for professional technicians.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="p-8 bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:border-blue-500 transition-colors group"
            >
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                <feature.icon className="h-6 w-6 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">{feature.name}</h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

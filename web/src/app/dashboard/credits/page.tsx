"use client";

import { useState } from "react";
import { Check, CreditCard, ShieldCheck, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const creditPackages = [
  { id: "pkg1", name: "Starter", credits: 50, price: 49, description: "Perfect for individual technicians starting out." },
  { id: "pkg2", name: "Professional", credits: 120, price: 99, description: "Best value for small repair shops.", popular: true },
  { id: "pkg3", name: "Business", credits: 350, price: 249, description: "Designed for high-volume service centers." },
  { id: "pkg4", name: "Enterprise", credits: 1000, price: 599, description: "Maximum credits for large-scale operations." },
];

export default function BuyCreditsPage() {
  const [selectedPkg, setSelectedPkg] = useState(creditPackages[1].id);
  const [paymentMethod, setPaymentMethod] = useState("stripe");
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePurchase = () => {
    setIsProcessing(true);
    // Mocking checkout process
    setTimeout(() => {
      alert("Purchase successful! (Mock)");
      setIsProcessing(false);
    }, 2000);
  };

  const selectedPackageData = creditPackages.find(p => p.id === selectedPkg);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">Purchase Credits</h1>
        <p className="text-zinc-500">Top up your account balance to continue using GSMFLOW tools.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4">
            {creditPackages.map((pkg) => (
              <div
                key={pkg.id}
                onClick={() => setSelectedPkg(pkg.id)}
                className={cn(
                  "relative p-5 rounded-2xl border-2 cursor-pointer transition-all",
                  selectedPkg === pkg.id
                    ? "border-blue-600 bg-blue-50/50 dark:bg-blue-900/10"
                    : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700"
                )}
              >
                {pkg.popular && (
                  <span className="absolute -top-3 right-4 bg-blue-600 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
                    Best Value
                  </span>
                )}
                <div className="flex justify-between items-center mb-1">
                  <h3 className="font-bold text-zinc-900 dark:text-white">{pkg.name}</h3>
                  <span className="text-xl font-bold text-blue-600">${pkg.price}</span>
                </div>
                <div className="text-sm text-zinc-500 mb-2">{pkg.credits} Credits</div>
                <p className="text-xs text-zinc-400 leading-relaxed">{pkg.description}</p>
                {selectedPkg === pkg.id && (
                  <div className="absolute top-1/2 -right-3 -translate-y-1/2 h-6 w-6 bg-blue-600 rounded-full flex items-center justify-center border-4 border-white dark:border-zinc-900">
                    <Check className="h-3 w-3 text-white" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-6 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Package</span>
                <span className="font-medium text-zinc-900 dark:text-white">{selectedPackageData?.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Credits</span>
                <span className="font-medium text-zinc-900 dark:text-white">{selectedPackageData?.credits}</span>
              </div>
              <div className="h-px bg-zinc-100 dark:bg-zinc-800" />
              <div className="flex justify-between items-center">
                <span className="font-bold text-zinc-900 dark:text-white">Total</span>
                <span className="text-2xl font-bold text-blue-600">${selectedPackageData?.price}</span>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <label className="text-sm font-bold text-zinc-900 dark:text-white block">Payment Method</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setPaymentMethod("stripe")}
                  className={cn(
                    "flex items-center justify-center gap-2 p-3 rounded-xl border-2 transition-all",
                    paymentMethod === "stripe"
                      ? "border-blue-600 bg-blue-50/50 dark:bg-blue-900/10 text-blue-600"
                      : "border-zinc-100 dark:border-zinc-800 text-zinc-500"
                  )}
                >
                  <CreditCard className="h-4 w-4" />
                  <span className="text-sm font-bold">Stripe</span>
                </button>
                <button
                  onClick={() => setPaymentMethod("paypal")}
                  className={cn(
                    "flex items-center justify-center gap-2 p-3 rounded-xl border-2 transition-all",
                    paymentMethod === "paypal"
                      ? "border-blue-600 bg-blue-50/50 dark:bg-blue-900/10 text-blue-600"
                      : "border-zinc-100 dark:border-zinc-800 text-zinc-500"
                  )}
                >
                  <Zap className="h-4 w-4" />
                  <span className="text-sm font-bold">PayPal</span>
                </button>
              </div>
            </div>

            <button
              onClick={handlePurchase}
              disabled={isProcessing}
              className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isProcessing ? "Processing..." : `Pay $${selectedPackageData?.price}`}
            </button>

            <div className="mt-6 flex items-center justify-center gap-2 text-[10px] text-zinc-400 uppercase tracking-widest font-bold">
              <ShieldCheck className="h-3 w-3" />
              Secure Encrypted Transaction
            </div>
          </div>

          <div className="p-6 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border border-zinc-100 dark:border-zinc-800">
             <h4 className="text-xs font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-2">Need a custom plan?</h4>
             <p className="text-xs text-zinc-500 mb-4">Contact our sales team for enterprise solutions and bulk credit discounts.</p>
             <button className="text-xs font-bold text-blue-600 hover:underline">Contact Sales →</button>
          </div>
        </div>
      </div>
    </div>
  );
}

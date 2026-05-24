import { Check } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Starter",
    price: "49",
    credits: "50",
    features: ["All Android Brands", "Community Support", "Basic FRP Tools"],
  },
  {
    name: "Professional",
    price: "99",
    credits: "120",
    popular: true,
    features: ["Priority Support", "Advanced IMEI Tools", "Beta Access", "Unlimited Bootloader Tools"],
  },
  {
    name: "Business",
    price: "249",
    credits: "350",
    features: ["API Access", "Dedicated Manager", "White-label Options", "Multi-user Access"],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
            Transparent Pricing
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Choose the plan that fits your business needs. Purchase more credits anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`p-8 rounded-3xl border ${
                plan.popular 
                ? "border-blue-600 shadow-xl relative bg-blue-50/50 dark:bg-blue-900/10" 
                : "border-zinc-200 dark:border-zinc-800"
              }`}
            >
              {plan.popular && (
                <span className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                  Most Popular
                </span>
              )}
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold text-zinc-900 dark:text-white">${plan.price}</span>
                <span className="text-zinc-500">/one-time</span>
              </div>
              <div className="mb-8 p-4 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-800">
                <span className="block text-sm text-zinc-500 uppercase tracking-wider font-bold mb-1">Includes</span>
                <span className="text-2xl font-bold text-blue-600">{plan.credits} Credits</span>
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-zinc-600 dark:text-zinc-400">
                    <Check className="h-5 w-5 text-blue-600 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link 
                href="/login" 
                className={`w-full block text-center py-4 rounded-xl font-bold transition-colors ${
                  plan.popular
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-white hover:bg-zinc-200 dark:hover:bg-zinc-700"
                }`}
              >
                Get Started
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

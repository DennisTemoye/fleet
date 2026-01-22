import { Truck, ShieldCheck, Zap, Globe, LineChart, Smartphone } from 'lucide-react';

export default function SolutionsPage() {
  const solutions = [
    {
      title: "Logistics & Delivery",
      icon: <Truck className="w-8 h-8" />,
      description: "Optimize last-mile delivery with AI-powered routing and real-time customer updates."
    },
    {
      title: "Construction Fleet",
      icon: <ShieldCheck className="w-8 h-8" />,
      description: "Monitor heavy equipment usage, prevent theft, and track engine hours automatically."
    },
    {
      title: "EV Fleet Management",
      icon: <Zap className="w-8 h-8" />,
      description: "Manage charging schedules, monitor battery health, and optimize range for electric vehicles."
    },
    {
      title: "Cold Chain",
      icon: <Globe className="w-8 h-8" />,
      description: "Ensure temperature compliance with real-time sensors and automated alert systems."
    },
    {
      title: "Enterprise Analytics",
      icon: <LineChart className="w-8 h-8" />,
      description: "Aggregated insights for large-scale operations to drive strategic decision making."
    },
    {
      title: "Driver Safety Program",
      icon: <Smartphone className="w-8 h-8" />,
      description: "Gamified driver scoring and coaching tools to reduce accidents and insurance premiums."
    }
  ];

  return (
    <main className="bg-white min-h-screen pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-5xl font-bold tracking-tighter text-black mb-6">
            Solutions for every industry.
          </h1>
          <p className="text-xl text-zinc-600">
            Whether you run a small local delivery service or a global logistics empire, Codera scales to meet your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((fmt, i) => (
            <div key={i} className="p-8 rounded-3xl border border-zinc-100 bg-zinc-50 hover:bg-white hover:shadow-xl hover:shadow-black/5 transition-all duration-300">
              <div className="mb-6 inline-block p-4 bg-white rounded-2xl shadow-sm text-black">
                {fmt.icon}
              </div>
              <h3 className="text-2xl font-bold text-black mb-3">{fmt.title}</h3>
              <p className="text-zinc-600 leading-relaxed">
                {fmt.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

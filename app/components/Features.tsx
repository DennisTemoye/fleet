import { MapPin, BarChart3, Clock, Shield } from 'lucide-react';

export function Features() {
  const features = [
    {
      title: "Real-Time Tracking",
      description: "Monitor your entire fleet's location, status, and speed in real-time on our interactive global map.",
      icon: <MapPin className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=2948"
    },
    {
      title: "Advanced Telematics",
      description: "Get deep insights into vehicle health, fuel consumption, and driver behavior to optimize efficiently.",
      icon: <BarChart3 className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2940"
    },
    {
      title: "Smart Scheduling",
      description: "Automate maintenance schedules and route planning to minimize downtime and maximize productivity.",
      icon: <Clock className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=2940"
    }
  ];

  return (
    <section id="products" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-20 max-w-3xl">
          <h2 className="text-4xl font-bold tracking-tight text-black mb-6">
            Everything you need to manage your fleet.
          </h2>
          <p className="text-lg text-zinc-600">
            From real-time tracking to predictive analytics, our platform provides end-to-end visibility and control over your operations.
          </p>
        </div>

        <div className="space-y-24">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={`flex flex-col gap-12 lg:items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'
              }`}
            >
              <div className="flex-1 space-y-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-zinc-100 text-black mb-2">
                  {feature.icon}
                </div>
                <h3 className="text-3xl font-bold text-black tracking-tight">{feature.title}</h3>
                <p className="text-lg text-zinc-600 leading-relaxed max-w-lg">
                  {feature.description}
                </p>
                <div className="pt-4">
                  <a href="#contact" className="text-sm font-semibold text-black border-b border-black pb-0.5 hover:text-zinc-600 hover:border-zinc-600 transition-colors">
                    Learn more
                  </a>
                </div>
              </div>
              
              <div className="flex-1 relative aspect-[4/3] bg-zinc-100 rounded-3xl overflow-hidden shadow-2xl shadow-zinc-200">
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-tr from-black/10 to-transparent z-10" />
                <img 
                  src={feature.image} 
                  alt={feature.title}
                  className="absolute inset-0 w-full h-full object-cover transform hover:scale-105 transition-transform duration-700" 
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import Image from 'next/image';
import { Check } from 'lucide-react';

export default function ProductsPage() {
  return (
    <main className="bg-white min-h-screen pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tighter text-black mb-16 text-center">
          The Codera Ecosystem
        </h1>

        <div className="space-y-32">
           {/* Product 1: Dashboard */}
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
             <div className="order-2 lg:order-1 relative aspect-[16/10] bg-zinc-900 rounded-3xl overflow-hidden shadow-2xl">
               {/* Mock UI */}
               <div className="absolute inset-0 flex items-center justify-center text-zinc-700">
                 <Image 
                   src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2940"
                   alt="Dashboard Interface"
                   fill
                   className="object-cover opacity-80"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                 <div className="absolute bottom-8 left-8 right-8 text-white">
                    <p className="font-mono text-sm opacity-70 mb-2">LIVE VIEW</p>
                    <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                        <div className="h-full w-2/3 bg-green-500 rounded-full"></div>
                    </div>
                 </div>
               </div>
             </div>
             <div className="order-1 lg:order-2 space-y-6">
                <div className="text-zinc-500 font-semibold tracking-wide uppercase text-sm">Command Center</div>
                <h2 className="text-4xl font-bold text-black">Fleet Dashboard</h2>
                <p className="text-lg text-zinc-600 leading-relaxed">
                  Your mission control. View every vehicle, driver, and asset on a single pane of glass. Customize alerts, generate reports, and analyze efficiency trends over time.
                </p>
                <ul className="space-y-3 pt-4">
                  {['Real-time GPS Tracking', 'Geofencing Alerts', 'Fuel Usage Analytics'].map(item => (
                    <li key={item} className="flex items-center gap-3 text-zinc-700 font-medium">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
             </div>
           </div>

           {/* Product 2: Driver App */}
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
             <div className="space-y-6">
                <div className="text-zinc-500 font-semibold tracking-wide uppercase text-sm">Mobile App</div>
                <h2 className="text-4xl font-bold text-black">Driver Companion</h2>
                <p className="text-lg text-zinc-600 leading-relaxed">
                  Empower your drivers with a tool they'll actually want to use. Digital inspections, route navigation, and direct communication with dispatch—all in their pocket.
                </p>
                <ul className="space-y-3 pt-4">
                  {['Digital DVIR Inspections', 'Turn-by-urn Navigation', 'Proof of Delivery'].map(item => (
                    <li key={item} className="flex items-center gap-3 text-zinc-700 font-medium">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
             </div>
             <div className="relative aspect-square lg:aspect-[4/5] max-w-md mx-auto bg-zinc-100 rounded-[3rem] border-8 border-zinc-900 overflow-hidden shadow-2xl">
               <Image 
                   src="https://images.unsplash.com/photo-1549488497-60193bb921de?auto=format&fit=crop&q=80&w=1000"
                   alt="Mobile App"
                   fill
                   className="object-cover"
                 />
             </div>
           </div>
        </div>
      </div>
    </main>
  );
}

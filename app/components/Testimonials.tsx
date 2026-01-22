'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Image from 'next/image';

const partners = [
  { name: "FedEx", logo: "https://upload.wikimedia.org/wikipedia/commons/b/b9/FedEx_Corporation_-_Logo.svg" },
  { name: "USPS", logo: "https://upload.wikimedia.org/wikipedia/commons/e/e0/USPS_Logo.svg" },
  { name: "TNT", logo: "https://upload.wikimedia.org/wikipedia/commons/b/b2/TNT_Express_Logo.svg" },
  { name: "Bring", logo: "https://upload.wikimedia.org/wikipedia/commons/c/c5/Bring_logo.svg" },
  { name: "Singapore Post", logo: "https://upload.wikimedia.org/wikipedia/en/1/1d/Singapore_Post_logo.svg" }
];

export function Testimonials() {
  return (
    <section className="bg-white py-32 px-6 relative overflow-hidden">
      {/* World Map Background Placeholder - Dotted Grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%">
          <pattern id="dot-grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
             <circle cx="2" cy="2" r="1.5" fill="black" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#dot-grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto space-y-24 relative z-10">
        <div className="text-center space-y-6 flex flex-col items-center">
          <span className="px-4 py-1.5 rounded-full bg-zinc-100 text-zinc-500 text-xs font-bold tracking-widest uppercase">
            Testimonial
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-black max-w-2xl leading-[1.1]">
            Customer testimonials for logistics services
          </h2>
        </div>

        {/* Main Testimonial UI */}
        <div className="relative max-w-4xl mx-auto py-20 flex flex-col items-center">
          {/* Floating Avatars */}
          <div className="absolute inset-0 pointer-events-none">
             {[
               { top: '10%', left: '15%', size: 48, img: "https://i.pravatar.cc/150?u=1" },
               { top: '30%', left: '0%', size: 40, img: "https://i.pravatar.cc/150?u=2" },
               { top: '70%', left: '10%', size: 56, img: "https://i.pravatar.cc/150?u=3" },
               { top: '15%', right: '10%', size: 44, img: "https://i.pravatar.cc/150?u=4" },
               { top: '60%', right: '5%', size: 52, img: "https://i.pravatar.cc/150?u=5" },
             ].map((av, i) => (
                <motion.div 
                  key={i}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut" }}
                  style={{ top: av.top, left: av.left, right: av.right, width: av.size, height: av.size }}
                  className="absolute rounded-full overflow-hidden border-2 border-white shadow-xl opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                >
                  <img src={av.img} alt="User" className="w-full h-full object-cover" />
                </motion.div>
             ))}
          </div>

          <div className="relative">
             <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-2xl mx-auto mb-10 z-20 relative ring-4 ring-brand/10">
                <img src="https://i.pravatar.cc/150?u=uthao_ceo" alt="Jane Cooper" className="w-full h-full object-cover" />
             </div>
             
             <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               className="bg-white p-12 rounded-[3rem] shadow-3xl shadow-black/5 text-center border border-zinc-50 relative z-10"
             >
                <p className="text-xl md:text-2xl font-medium text-black leading-relaxed max-w-2xl mx-auto mb-10">
                  &quot;We count on Uthao for warehousing and freight forwarding. Their attention to detail and professionalism ensure our goods arrive safely and on schedule—every time.&quot;
                </p>
                <div className="space-y-1">
                   <h4 className="text-xl font-bold text-black">Jane Cooper</h4>
                   <p className="text-zinc-500">GlobalRetail Inc.</p>
                </div>
             </motion.div>
          </div>

          <div className="flex items-center gap-4 mt-12">
             <button className="w-14 h-14 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-400 hover:border-brand hover:text-brand transition-all">
                <ArrowLeft className="w-6 h-6" />
             </button>
             <button className="w-14 h-14 rounded-full bg-brand flex items-center justify-center text-white hover:bg-brand/80 transition-all shadow-xl shadow-brand/20">
                <ArrowRight className="w-6 h-6" />
             </button>
          </div>
        </div>

        {/* Partners Section */}
        <div className="pt-24 border-t border-zinc-100 text-center space-y-12">
           <h3 className="text-xl font-bold text-black tracking-tight">Partners of world leading companies</h3>
           <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
              {partners.map((p, i) => (
                <img key={i} src={p.logo} alt={p.name} className="h-8 md:h-10 object-contain" />
              ))}
           </div>
        </div>
      </div>
    </section>
  );
}

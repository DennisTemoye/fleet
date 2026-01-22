'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Image from 'next/image';

const items = [
  {
    title: "Ocean cargo",
    image: "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?q=80&w=2940&auto=format&fit=crop",
    id: "/01"
  },
  {
    title: "Air cargo",
    image: "https://images.unsplash.com/photo-1570646541575-934d75304031?q=80&w=2940&auto=format&fit=crop",
    id: "/02"
  },
  {
    title: "Container cargo",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2940&auto=format&fit=crop",
    id: "/03"
  },
  {
    title: "Rail transport",
    image: "https://images.unsplash.com/photo-1474487056217-76feefee0fbc?q=80&w=2940&auto=format&fit=crop",
    id: "/04"
  }
];

export function Services() {
  return (
    <section className="bg-zinc-950 py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-20">
        <div className="text-center space-y-6 flex flex-col items-center">
          <span className="px-4 py-1.5 rounded-full bg-white/10 text-white/60 text-xs font-bold tracking-widest uppercase">
            Services
          </span>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tighter text-white max-w-2xl leading-[1.1]">
            Tailored solutions for your business requirements
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative aspect-[3/4] rounded-[2.5rem] overflow-hidden bg-zinc-900 border border-white/5 shadow-2xl"
            >
              <Image 
                 src={item.image}
                 alt={item.title}
                 fill
                 className="object-cover opacity-60 group-hover:scale-110 group-hover:opacity-100 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              
              <div className="absolute top-6 right-8 text-white/40 font-mono text-sm">{item.id}</div>
              <div className="absolute bottom-10 left-8 right-8">
                <h3 className="text-2xl font-bold text-white tracking-tight">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Custom Slider UI */}
        <div className="flex items-center justify-center gap-6 pt-10">
           <button className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
             <ArrowLeft className="w-5 h-5" />
           </button>
           
           <div className="flex items-center gap-4 bg-white/5 border border-white/10 px-6 py-3 rounded-full">
              <span className="text-brand font-bold border-b-2 border-brand pb-0.5">01</span>
              <div className="w-12 h-0.5 bg-brand/30 relative">
                 <div className="absolute left-0 top-0 h-full w-1/3 bg-brand" />
              </div>
              <span className="text-white/40 font-bold">02</span>
              <span className="text-white/40 font-bold">03</span>
           </div>

           <button className="w-12 h-12 rounded-full bg-brand flex items-center justify-center text-white hover:bg-brand/80 transition-all shadow-xl shadow-brand/20">
             <ArrowRight className="w-5 h-5" />
           </button>
        </div>
      </div>
    </section>
  );
}

'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

export function CallToAction() {
  return (
    <section className="bg-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="relative w-full h-[500px] md:h-[600px] rounded-[3rem] overflow-hidden bg-zinc-950">
          {/* Background Image - Container with Crane */}
          <Image 
            src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2940&auto=format&fit=crop"
            alt="Logistic Hub"
            fill
            className="object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

          {/* Branded Container Overlay */}
          <div className="absolute bottom-0 right-0 w-[500px] lg:w-[800px] aspect-[16/9] -mb-20 -mr-20 z-0 opacity-80 pointer-events-none">
             <div className="relative w-full h-full">
                <div className="absolute inset-0 bg-brand rounded-[3rem] transform -skew-x-12 flex items-center justify-center border-t-8 border-l-8 border-white/10">
                  <span className="text-white text-[150px] font-black tracking-tighter opacity-10 -rotate-12 translate-x-20">uthao</span>
                </div>
             </div>
          </div>

          <div className="relative z-10 h-full flex flex-col justify-center px-10 md:px-20 max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-bold tracking-tighter text-white leading-[1.1] mb-12"
            >
              Tailored solutions for your business requirements
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
               <button className="group flex items-center gap-4 bg-brand px-1 py-1 pr-8 rounded-full text-white font-bold text-lg hover:bg-brand/90 transition-all shadow-2xl shadow-brand/40">
                 <div className="bg-brand-foreground/10 p-4 rounded-full">
                    Ship now
                 </div>
                 <div className="w-12 h-12 rounded-full bg-white text-brand flex items-center justify-center group-hover:translate-x-2 transition-transform">
                    <ArrowRight className="w-6 h-6" />
                 </div>
               </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

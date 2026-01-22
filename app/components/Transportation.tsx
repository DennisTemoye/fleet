'use client';

import { motion } from 'framer-motion';
import { ArrowLeftRight } from 'lucide-react';
import Image from 'next/image';

export function Transportation() {
  return (
    <section className="bg-white py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-6 max-w-2xl mx-auto mb-20">
          <h2 className="text-5xl md:text-6xl font-bold tracking-tighter text-black">
            All set for seamless transportation
          </h2>
          <p className="text-zinc-500 text-lg leading-relaxed">
            We make logistic shipping much and straightforward. Combining good service and technology make everything efficient.
          </p>
        </div>

        {/* Route Visualization */}
        <div className="relative flex flex-col items-center mb-32">
          <div className="flex items-center justify-between w-full max-w-4xl relative z-10">
            <div className="text-center">
              <span className="px-5 py-1.5 rounded-full bg-zinc-900 text-white text-sm font-bold block mb-4">From</span>
              <p className="text-2xl font-bold text-black font-serif">Hongkong</p>
            </div>
            
            <div className="text-center">
              <span className="px-5 py-1.5 rounded-full bg-zinc-900 text-white text-sm font-bold block mb-4">To</span>
              <p className="text-2xl font-bold text-black font-serif">Los Angeles</p>
            </div>
          </div>

          {/* Curved Dash Line SVG */}
          <div className="absolute top-10 left-1/2 -translate-x-1/2 w-full max-w-3xl pointer-events-none">
            <svg viewBox="0 0 800 200" className="w-full">
              <motion.path 
                d="M 100 100 Q 400 -50 700 100" 
                fill="none" 
                stroke="#eee" 
                strokeWidth="2" 
                strokeDasharray="8 8" 
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5 }}
              />
            </svg>
            <motion.div 
               initial={{ left: '0%', top: '50%' }}
               whileInView={{ left: '50%', top: '10%' }}
               viewport={{ once: true }}
               transition={{ duration: 1.5 }}
               className="absolute w-12 h-12 rounded-full bg-brand text-white flex items-center justify-center -translate-x-1/2 -translate-y-1/2 shadow-xl shadow-brand/20 z-20"
            >
              <ArrowLeftRight className="w-5 h-5" />
            </motion.div>
          </div>
        </div>

        {/* Tracking Card & Container */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center bg-[#FFCE54]/10 rounded-[3rem] p-8 md:p-16 border border-[#FFCE54]/20">
          <div className="lg:col-span-6 space-y-10">
            <h3 className="text-3xl font-bold text-black tracking-tight">Shipment No 88-729534</h3>
            
            <div className="space-y-0 relative">
              {/* Timeline Items */}
              {[
                { step: "3", title: "Arrived at Port of Los Angeles", loc: "Los Angeles, CA, USA", status: "Shipment waiting for dispatched", active: true },
                { step: "2", title: "Reached to Port Jabel Ali", loc: "Dubai, United Arab Emirates", status: "Port clearance completed", active: false },
                { step: "1", title: "Depart from Tsim Sha Tsui", loc: "Harbour Building, 38 Pier Road, HK", status: "9114901075742164800018", active: false }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 pb-12 relative group">
                  {i < 2 && <div className="absolute left-[17px] top-9 bottom-0 w-px border-l-2 border-dashed border-zinc-200" />}
                  <div className={`w-9 h-9 rounded-full shrink-0 flex items-center justify-center font-bold text-sm z-10 ${item.active ? 'bg-brand text-white' : 'bg-brand/20 text-brand'}`}>
                    {item.step}
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-black text-lg">{item.title}</h4>
                    <p className="text-zinc-600 font-medium">{item.loc}</p>
                    <p className="text-zinc-400 text-sm">{item.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 relative mt-12 lg:mt-0">
            <motion.div 
               whileHover={{ rotate: -2, scale: 1.05 }}
               transition={{ type: "spring", stiffness: 300 }}
               className="relative aspect-[4/3] w-full max-w-lg mx-auto"
            >
              <div className="absolute inset-0 bg-brand rounded-3xl transform rotate-6 border-8 border-white/20 shadow-2xl overflow-hidden flex flex-col justify-center">
                 <div className="px-10 space-y-4">
                    <span className="text-white text-7xl font-black block tracking-tighter">uthao</span>
                    <div className="h-2 w-full bg-white/20 rounded-full" />
                    <div className="text-white font-mono text-2xl">88-729534</div>
                 </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

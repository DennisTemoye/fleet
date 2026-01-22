'use client';

import { motion } from 'framer-motion';

const faqs = [
  {
    id: "1",
    q: "Do you handle international shipments?",
    a: "Yes, we offer international shipping to a wide range of countries. Please check our shipping policy or contact customer support for specific destination availability."
  },
  {
    id: "2",
    q: "What types of shipping services do you offer?",
    a: "We provide several shipping options including standard, expedited, and express services. The available options may vary depending on your location and the items ordered."
  },
  {
    id: "3",
    q: "Can I track my shipment?",
    a: "Absolutely. Once your order is shipped, you will receive a tracking number via email. You can use this to monitor your shipment's progress in real time."
  },
  {
    id: "4",
    q: "How long does delivery take?",
    a: "Delivery times vary depending on the shipping method and destination. Typically, international orders arrive within 5 to 15 business days. Express options may offer faster delivery."
  }
];

export function FAQ() {
  return (
    <section className="bg-white py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-6 flex flex-col items-center mb-24">
          <span className="px-4 py-1.5 rounded-full bg-zinc-100 text-zinc-500 text-xs font-bold tracking-widest uppercase">
            FAQs
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-black max-w-2xl leading-[1.1]">
            Questions? <br /> Glad you asked
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 max-w-4xl mx-auto">
          {faqs.map((faq, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, y: 10 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="group flex flex-col md:flex-row gap-8 py-10 border-b border-zinc-100 last:border-0"
             >
                <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-sm ${i === 0 ? 'bg-orange-600 text-white' : 'bg-zinc-100 text-zinc-400'}`}>
                   {faq.id}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
                   <h3 className="text-xl font-bold text-black">{faq.q}</h3>
                   <p className="text-zinc-500 leading-relaxed">{faq.a}</p>
                </div>
             </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

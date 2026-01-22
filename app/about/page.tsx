import Image from 'next/image';

export default function AboutPage() {
  return (
    <main className="bg-white min-h-screen pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-black mb-12">
          Driven by data. <br /> Powered by people.
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-start mb-24">
          <div className="text-xl text-zinc-600 leading-relaxed space-y-6">
            <p>
              Founded in 2024, Codera set out with a simple mission: to transform the chaotic world of fleet management into a streamlined, data-driven operation.
            </p>
            <p>
              We believe that logistics shouldn't be a guessing game. By combining cutting-edge IoT hardware with intuitive software, we give fleet managers the visibility they've always needed but never had.
            </p>
            <p>
              Today, we track over 100,000 vehicles across 4 continents, helping businesses save millions in fuel costs and significantly reducing their carbon footprint.
            </p>
          </div>
          <div className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden bg-zinc-100 shadow-xl">
             <Image 
               src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2940"
               alt="Team working together"
               fill
               className="object-cover"
             />
          </div>
        </div>

        <div className="border-t border-zinc-100 pt-16">
          <h2 className="text-3xl font-bold mb-12">Leadership</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Alex Chen", role: "CEO & Founder", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200" },
              { name: "Sarah Miller", role: "CTO", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200" },
              { name: "David Okonjo", role: "Head of Operations", image: "https://images.unsplash.com/photo-1566492031773-4fbc71763c63?auto=format&fit=crop&q=80&w=200" }
            ].map((person, i) => (
              <div key={i} className="group">
                <div className="relative aspect-[3/4] mb-4 overflow-hidden rounded-2xl bg-zinc-100">
                  <Image src={person.image} alt={person.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <h3 className="text-lg font-bold text-black">{person.name}</h3>
                <p className="text-zinc-500">{person.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

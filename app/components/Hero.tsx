import Image from 'next/image';

export function Hero() {
  return (
    <section id="hero" className="flex flex-col items-center justify-start pt-24 pb-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-4xl mx-auto space-y-6">
        <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tighter text-black leading-[1.1] md:leading-[1.05]">
          Control your fleet <br className="hidden md:block" /> like never before.
        </h1>
        <p className="text-lg md:text-xl text-zinc-600 max-w-2xl mx-auto leading-relaxed">
          Real-time tracking, advanced analytics, and seamless <br className="hidden md:block" /> management – all in one powerful platform.
        </p>
      </div>

      <div className="relative w-full mt-16 md:mt-24 aspect-[16/9] md:aspect-[21/9] rounded-lg overflow-visible">
        {/* Placeholder for the truck image. Ideally this would be the uploaded image or a generated one. 
            Using a premium Unsplash image that matches the description. */}
        <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl shadow-indigo-500/10">
           <Image 
             src="https://images.unsplash.com/photo-1591768793355-74d04bb6608f?q=80&w=2940&auto=format&fit=crop"
             alt="Fleet Truck"
             fill
             className="object-cover object-center"
             priority
           />
           {/* Overlay to ensure text readability if needed, or just style */}
           <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  );
}

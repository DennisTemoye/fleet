export function Stats() {
  const stats = [
    {
      label: "Time saving",
      value: "20%",
      metric: "less mundanity",
      description: "Process automation frees you to focus on other tasks."
    },
    {
      label: "Safety",
      value: "50%",
      metric: "fewer accidents.",
      description: "Analyzing driving behavior improves road safety."
    },
    {
      label: "Improving efficiency",
      value: "30%",
      metric: "reduction in fuel costs.",
      description: "Route optimization saves up to a third on fuel."
    }
  ];

  return (
    <section id="solutions" className="bg-zinc-50/50 py-24 md:py-32 border-t border-zinc-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 md:mb-24 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-black">
            Useful for business.
          </h2>
          <p className="text-lg text-zinc-600 max-w-xl mx-auto">
            Our technologies enhance business efficiency and driver safety.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-[2rem] shadow-[0_2px_40px_-12px_rgba(0,0,0,0.06)] hover:shadow-[0_2px_40px_-12px_rgba(0,0,0,0.1)] transition-shadow duration-500 flex flex-col items-start h-full"
            >
              <div className="bg-zinc-100 px-3 py-1 rounded-full text-xs font-semibold text-zinc-600 mb-8 uppercase tracking-wide">
                {stat.label}
              </div>
              
              <div className="mt-auto space-y-4">
                <div className="space-y-1">
                  <span className="text-6xl md:text-7xl font-bold tracking-tighter block text-black">
                    {stat.value}
                  </span>
                  <p className="text-xl font-medium text-black">
                    {stat.metric}
                  </p>
                </div>
                
                <p className="text-sm text-zinc-500 leading-relaxed italic border-t border-zinc-100 pt-4 mt-4">
                  {stat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

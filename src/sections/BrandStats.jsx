import { Info } from 'lucide-react';
import { DEMO_STATS } from '../data/testimonials';
import { BRAND_CONFIG } from '../config/brand';

export default function BrandStats() {
  return (
    <section className="py-16 sm:py-20 bg-[#2246A3] text-white">
      <div className="leo-container space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-white/20">
          {DEMO_STATS.map((stat, idx) => (
            <div
              key={stat.id}
              data-aos="fade-up"
              data-aos-delay={idx * 80}
              className="lg:px-8 text-center"
            >
              <div className="font-heading font-extrabold text-4xl sm:text-5xl text-[#F4C542] tracking-tight">
                {stat.figure}
              </div>
              <div className="mt-2 font-heading font-bold text-base sm:text-lg text-white">
                {stat.label}
              </div>
              <div className="mt-1 font-tech text-xs text-slate-200">{stat.note}</div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2.5 text-center text-xs sm:text-sm text-slate-100 bg-white/10 border border-white/15 rounded-xl px-5 py-3 max-w-3xl mx-auto">
          <Info className="w-4 h-4 text-[#F4C542] shrink-0" aria-hidden="true" />
          <p>{BRAND_CONFIG.notices.statsDisclaimer}</p>
        </div>
      </div>
    </section>
  );
}

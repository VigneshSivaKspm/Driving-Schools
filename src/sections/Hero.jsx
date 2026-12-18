import { ArrowRight, CheckCircle2, Compass, ShieldCheck } from 'lucide-react';

const HERO_HIGHLIGHTS = [
  'Beginner-Focused Learning',
  'Manual and Automatic Concepts',
  'Responsible Driving Awareness',
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#FAFBFD] via-[#EAF0FB]/65 to-[#FAFBFD] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 border-b border-[#DCE3ED]"
    >
      {/* Subtle Road-Path SVG Accent */}
      <svg
        className="pointer-events-none absolute -top-10 right-0 w-[620px] h-[520px] opacity-25 text-[#2246A3]"
        viewBox="0 0 600 500"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M 40 460 C 170 390, 220 260, 340 220 C 460 180, 500 90, 580 30"
          stroke="currentColor"
          strokeWidth="44"
          strokeLinecap="round"
          strokeOpacity="0.12"
        />
        <path
          d="M 40 460 C 170 390, 220 260, 340 220 C 460 180, 500 90, 580 30"
          stroke="#F4C542"
          strokeWidth="4"
          strokeDasharray="14 14"
          strokeLinecap="round"
          className="animate-route-draw"
        />
      </svg>

      <div className="leo-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Typography Panel — First on both mobile & desktop so headline + CTA sit above photography on mobile */}
          <div className="lg:col-span-6 space-y-6">
            <div className="animate-hero-rise inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#DCE3ED] shadow-xs font-tech text-xs font-semibold text-[#2246A3]">
              <ShieldCheck className="w-4 h-4 text-[#28956E]" aria-hidden="true" />
              <span>Supportive Driving Education Academy</span>
            </div>

            <h1 className="animate-hero-rise font-heading font-extrabold tracking-tight text-[#1A2941] leading-[1.1] text-[clamp(2.15rem,4.4vw,3.65rem)]">
              Your First Step
              <span className="block text-[#2246A3]">Towards Confident Driving.</span>
            </h1>

            <p className="animate-hero-rise-delay-1 text-base sm:text-lg text-[#647184] leading-relaxed max-w-xl">
              Discover structured driving education concepts designed to help beginners develop vehicle familiarity, responsible road habits and greater confidence behind the wheel.
            </p>

            <div className="animate-hero-rise-delay-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <a
                href="#courses"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#2246A3] text-white font-heading font-semibold text-sm sm:text-base hover:bg-[#1B3987] transition-all shadow-md"
              >
                <span>Explore Our Courses</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#learning-journey"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-[#DCE3ED] text-[#1A2941] font-heading font-semibold text-sm sm:text-base hover:border-[#2246A3] hover:text-[#2246A3] transition-colors"
              >
                <Compass className="w-4 h-4 text-[#2246A3]" aria-hidden="true" />
                <span>Discover Your Learning Journey</span>
              </a>
            </div>

            <ul className="animate-hero-rise-delay-2 pt-3 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-[#DCE3ED]">
              {HERO_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#202B3A]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#28956E] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Asymmetric Photography Composition */}
          <div className="lg:col-span-6 relative">
            <div className="animate-hero-rise-delay-1 relative rounded-2xl overflow-hidden border border-[#DCE3ED] shadow-xl bg-white">
              <img
                src="/images/hero-instruction.webp"
                alt="Adult beginner learner and driving instructor beside a stationary training vehicle in daylight"
                width="1200"
                height="800"
                fetchPriority="high"
                className="w-full aspect-[16/10] object-cover"
              />
              <div className="px-5 py-3.5 bg-white/95 border-t border-[#DCE3ED] flex flex-wrap items-center justify-between gap-2">
                <span className="font-heading font-semibold text-xs sm:text-sm text-[#1A2941]">
                  Supervised Stationary Orientation &amp; Calm Progression
                </span>
                <span className="font-tech text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FFF5D6] text-[#1A2941]">
                  Illustrative Scene
                </span>
              </div>
            </div>

            {/* Complementary Exterior Vehicle Thumbnail */}
            <div className="hidden sm:block absolute -bottom-6 -left-6 w-52 md:w-60 rounded-2xl overflow-hidden border-4 border-white shadow-xl bg-white animate-hero-rise-delay-2">
              <img
                src="/images/hero-exterior.webp"
                alt="Clean compact hatchback training vehicle parked neatly in daylight"
                width="1000"
                height="667"
                className="w-full aspect-[16/10] object-cover"
              />
              <div className="px-3 py-2 bg-[#1A2941] text-white text-[11px] font-tech">
                Contemporary Training Car Concept
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

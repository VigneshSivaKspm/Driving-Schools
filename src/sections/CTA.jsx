import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-[#1A2941] text-white py-16 sm:py-24">
      <img
        src="/images/cta-morning-car.webp"
        alt="Passenger training car parked calmly beside a quiet tree-lined road in morning light"
        loading="lazy"
        width="1400"
        height="800"
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#142033]/95 via-[#1A2941]/88 to-[#2246A3]/75"
        aria-hidden="true"
      />

      <div className="leo-container relative z-10 text-center max-w-3xl mx-auto space-y-6">
        <div
          data-aos="fade-up"
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 font-tech text-xs font-semibold text-[#F4C542]"
        >
          <span>Learn with Confidence. Drive with Responsibility.</span>
        </div>

        <h2
          data-aos="fade-up"
          data-aos-delay="80"
          className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight"
        >
          Every Great Journey Begins
          <span className="block text-[#F4C542]">with a First Step.</span>
        </h2>

        <p
          data-aos="fade-up"
          data-aos-delay="140"
          className="text-base sm:text-lg text-slate-200 leading-relaxed"
        >
          Explore supportive driving education concepts designed around responsible learning, individual progress and greater confidence behind the wheel.
        </p>

        <div
          data-aos="fade-up"
          data-aos-delay="200"
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
        >
          <a
            href="#courses"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#2246A3] text-white font-heading font-semibold text-sm sm:text-base hover:bg-[#1B3987] transition-colors shadow-lg border border-white/15"
          >
            <span>Explore Driving Courses</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#F4C542] text-[#1A2941] font-heading font-bold text-sm sm:text-base hover:bg-[#e5b838] transition-colors shadow-lg"
          >
            <span>Request Course Enquiry — Demo</span>
          </a>
        </div>
      </div>
    </section>
  );
}

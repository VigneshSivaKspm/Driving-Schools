import { LEARNING_STAGES } from '../data/learningStages';

export default function LearningRoadmap() {
  return (
    <div className="relative">
      {/* Desktop subtle curved road connector behind cards */}
      <div
        className="hidden lg:block pointer-events-none absolute top-14 left-8 right-8 h-1 border-t-2 border-dashed border-[#2246A3]/30"
        aria-hidden="true"
      />

      {/* Mobile vertical road connector */}
      <div
        className="lg:hidden pointer-events-none absolute top-6 bottom-6 left-6 w-0.5 border-l-2 border-dashed border-[#2246A3]/35"
        aria-hidden="true"
      />

      <ol className="space-y-6 lg:space-y-0 lg:grid lg:grid-cols-7 lg:gap-4 relative">
        {LEARNING_STAGES.map((item, idx) => (
          <li
            key={item.stage}
            data-aos="fade-up"
            data-aos-delay={idx * 75}
            className="relative pl-16 lg:pl-0 flex flex-col"
          >
            {/* Stage Marker */}
            <div className="absolute left-0 top-1 lg:static lg:mx-auto lg:mb-4 w-12 h-12 rounded-full bg-[#2246A3] text-white border-4 border-[#EAF0FB] shadow-md flex items-center justify-center font-heading font-extrabold text-sm z-10">
              {String(item.stage).padStart(2, '0')}
            </div>

            <div className="group bg-white rounded-2xl border border-[#DCE3ED] overflow-hidden shadow-sm hover:shadow-md transition-all flex-1 flex flex-col">
              <div className="aspect-[16/10] lg:aspect-[4/3] overflow-hidden bg-[#EAF0FB]">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  width="600"
                  height="450"
                  className="w-full h-full object-cover leo-img-zoom"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <span className="font-tech text-[11px] font-semibold uppercase tracking-wider text-[#2246A3]">
                  Stage {item.stage}
                </span>
                <h3 className="mt-1 font-heading font-bold text-base text-[#1A2941] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#647184] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

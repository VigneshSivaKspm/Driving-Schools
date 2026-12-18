import { ArrowRight, CheckCircle2, Clock, Users } from 'lucide-react';

export default function CourseCard({ course, variant = 'compact', aosDelay = 0 }) {
  if (variant === 'featured') {
    return (
      <article
        data-aos="fade-up"
        data-aos-delay={aosDelay}
        className="group bg-white rounded-2xl border border-[#DCE3ED] overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-[#EAF0FB]">
          <img
            src={course.image}
            alt={course.imageAlt}
            loading="lazy"
            width="1200"
            height="750"
            className="w-full h-full object-cover leo-img-zoom"
          />
          <div className="absolute top-3.5 left-3.5 inline-flex items-center px-3 py-1 rounded-full bg-white/95 text-[#2246A3] font-tech text-xs font-semibold shadow-sm border border-[#DCE3ED]">
            {course.transmission}
          </div>
        </div>

        <div className="p-6 flex flex-col flex-1 justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-tech text-[#647184] mb-2">
              <Clock className="w-3.5 h-3.5 text-[#2246A3]" aria-hidden="true" />
              <span>{course.duration}</span>
            </div>
            <h3 className="font-heading font-bold text-xl text-[#1A2941] leading-snug">
              {course.name}
            </h3>
            <p className="mt-2.5 text-sm text-[#647184] leading-relaxed">
              {course.description}
            </p>
            <div className="mt-3 flex items-start gap-2 text-xs text-[#202B3A] bg-[#EAF0FB]/70 rounded-lg px-3 py-2">
              <Users className="w-3.5 h-3.5 text-[#2246A3] mt-0.5 shrink-0" aria-hidden="true" />
              <span>
                <strong className="font-semibold">Intended audience:</strong> {course.audience}
              </span>
            </div>

            <ul className="mt-4 space-y-1.5">
              {course.themes.map((theme) => (
                <li
                  key={theme}
                  className="flex items-start gap-2 text-sm text-[#202B3A]"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#28956E] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{theme}</span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#2246A3] text-white font-heading font-semibold text-sm hover:bg-[#1B3987] transition-colors"
          >
            <span>Explore Course</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </article>
    );
  }

  return (
    <article
      data-aos="fade-up"
      data-aos-delay={aosDelay}
      className="group bg-white rounded-2xl border border-[#DCE3ED] p-5 sm:p-6 shadow-sm hover:shadow-md hover:border-[#2246A3]/40 transition-all duration-300 flex flex-col justify-between gap-4"
    >
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
        <div className="w-full sm:w-36 md:w-40 aspect-[4/3] sm:aspect-square rounded-xl overflow-hidden bg-[#EAF0FB] shrink-0">
          <img
            src={course.image}
            alt={course.imageAlt}
            loading="lazy"
            width="600"
            height="450"
            className="w-full h-full object-cover leo-img-zoom"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="font-tech text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#EAF0FB] text-[#2246A3]">
              {course.category}
            </span>
            <span className="font-tech text-xs text-[#647184]">{course.duration}</span>
          </div>
          <h3 className="font-heading font-bold text-lg text-[#1A2941] leading-snug">
            {course.name}
          </h3>
          <p className="mt-1.5 text-sm text-[#647184] leading-relaxed">
            {course.description}
          </p>
          <p className="mt-2 text-xs text-[#202B3A]">
            <span className="font-semibold text-[#1A2941]">Audience:</span> {course.audience}
          </p>
        </div>
      </div>

      <div className="pt-3 border-t border-[#DCE3ED]/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {course.themes.map((theme) => (
            <span
              key={theme}
              className="text-xs bg-[#FAFBFD] border border-[#DCE3ED] text-[#202B3A] px-2.5 py-1 rounded-md"
            >
              {theme}
            </span>
          ))}
        </div>
        <a
          href="#contact"
          className="inline-flex items-center gap-1.5 text-sm font-heading font-semibold text-[#2246A3] hover:text-[#1B3987] shrink-0 transition-colors"
        >
          <span>Explore Course</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

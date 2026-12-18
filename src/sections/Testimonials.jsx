import { Quote, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { TESTIMONIALS } from '../data/testimonials';
import { BRAND_CONFIG } from '../config/brand';

export default function Testimonials() {
  return (
    <section className="leo-section bg-[#EAF0FB]/60 border-y border-[#DCE3ED]">
      <div className="leo-container space-y-12">
        <SectionHeading
          eyebrow="Sample Student Testimonials"
          title="Every Confident Journey Starts Somewhere."
          description="Illustrative learner perspectives highlighting how structured, respectful instruction supports different goals."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <article
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={idx * 80}
              className="bg-white rounded-2xl border border-[#DCE3ED] p-6 shadow-sm flex flex-col justify-between gap-5"
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-[#EAF0FB] text-[#2246A3] flex items-center justify-center mb-4">
                  <Quote className="w-5 h-5" aria-hidden="true" />
                </div>
                <p className="text-sm text-[#202B3A] leading-relaxed">{item.quote}</p>
              </div>
              <div className="pt-4 border-t border-[#DCE3ED]">
                <span className="font-heading font-bold text-sm text-[#1A2941] block">
                  {item.persona}
                </span>
                <span className="font-tech text-[11px] text-[#647184]">
                  Sample Persona
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="flex items-start gap-3 max-w-3xl mx-auto rounded-xl bg-white border border-[#DCE3ED] px-5 py-4 text-sm text-[#647184]">
          <Info className="w-5 h-5 text-[#2246A3] shrink-0 mt-0.5" aria-hidden="true" />
          <p>{BRAND_CONFIG.notices.testimonialsDisclaimer}</p>
        </div>
      </div>
    </section>
  );
}

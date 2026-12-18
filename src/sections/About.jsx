import { Compass, Eye } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

export default function About() {
  return (
    <section id="about" className="leo-section bg-white border-y border-[#DCE3ED]">
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Visual Grid */}
          <div
            data-aos="fade-right"
            className="lg:col-span-6 grid grid-cols-12 gap-4 items-stretch"
          >
            <div className="col-span-7 rounded-2xl overflow-hidden border border-[#DCE3ED] shadow-sm bg-[#EAF0FB]">
              <img
                src="/images/academy-reception.webp"
                alt="Bright modern driving school reception and briefing lounge"
                loading="lazy"
                width="1000"
                height="750"
                className="w-full h-full min-h-[260px] object-cover"
              />
            </div>
            <div className="col-span-5 flex flex-col gap-4">
              <div className="rounded-2xl overflow-hidden border border-[#DCE3ED] shadow-sm bg-[#EAF0FB] flex-1">
                <img
                  src="/images/learner-diagram.webp"
                  alt="Right-hand-drive passenger vehicle interior cockpit for supervised orientation"
                  loading="lazy"
                  width="1000"
                  height="750"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden border border-[#DCE3ED] shadow-sm bg-[#EAF0FB] flex-1">
                <img
                  src="/images/hero-exterior.webp"
                  alt="Stationary compact training car in daylight"
                  loading="lazy"
                  width="1000"
                  height="667"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Editorial Copy */}
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="About LEO Driving School"
              title="Building Confidence, One Learning Experience at a Time."
            />

            <div className="space-y-4 text-base text-[#647184] leading-relaxed">
              <p>
                LEO Driving School represents a modern driving education concept built around patient instruction, structured learning and responsible road awareness.
              </p>
              <p>
                Our demonstration programmes showcase different approaches to beginner education, manual and automatic vehicle familiarity, refresher learning and individual confidence development.
              </p>
              <p>
                The training philosophy emphasises the importance of professional instruction, appropriate supervision and gradual learning based on each individual&apos;s requirements.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl bg-[#FAFBFD] border border-[#DCE3ED] p-5">
                <div className="w-10 h-10 rounded-full bg-[#EAF0FB] text-[#2246A3] flex items-center justify-center mb-3">
                  <Compass className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-heading font-bold text-base text-[#1A2941]">Mission</h3>
                <p className="mt-1.5 text-sm text-[#647184] leading-relaxed">
                  To demonstrate a responsible driving education experience centred on patient learning and road-safety awareness.
                </p>
              </div>

              <div className="rounded-2xl bg-[#FAFBFD] border border-[#DCE3ED] p-5">
                <div className="w-10 h-10 rounded-full bg-[#FFF5D6] text-[#1A2941] flex items-center justify-center mb-3">
                  <Eye className="w-5 h-5 text-[#2246A3]" aria-hidden="true" />
                </div>
                <h3 className="font-heading font-bold text-base text-[#1A2941]">Vision</h3>
                <p className="mt-1.5 text-sm text-[#647184] leading-relaxed">
                  To represent a modern driving academy where approachable instruction and structured training encourage responsible road users.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

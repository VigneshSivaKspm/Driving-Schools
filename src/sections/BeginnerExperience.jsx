import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const SUPPORTIVE_THEMES = [
  'Respectful communication',
  'Patient learning environment',
  'Individual confidence development',
  'Professional instruction',
  'Flexible programme concepts',
  'Inclusive training experience',
];

export default function BeginnerExperience() {
  return (
    <section className="leo-section bg-[#FAFBFD]">
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="Women and Beginner-Friendly Training"
              title="A Supportive Space for Every Learner."
              description="Every learner begins with different experiences and expectations. A supportive driving education environment should encourage questions, respect individual learning pace and provide appropriate supervised instruction."
            />

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {SUPPORTIVE_THEMES.map((theme) => (
                <li
                  key={theme}
                  className="flex items-center gap-2.5 bg-white rounded-xl border border-[#DCE3ED] px-4 py-3 text-sm font-semibold text-[#1A2941]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#28956E] shrink-0" aria-hidden="true" />
                  <span>{theme}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <a
                href="#courses"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#2246A3] text-white font-heading font-semibold text-sm hover:bg-[#1B3987] transition-colors shadow-sm"
              >
                <span>Explore Beginner-Friendly Courses</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div
            data-aos="fade-left"
            className="lg:col-span-6 grid grid-cols-2 gap-4"
          >
            <div className="col-span-2 rounded-2xl overflow-hidden border border-[#DCE3ED] shadow-sm bg-white">
              <img
                src="/images/about-instruction.webp"
                alt="Adult woman learner seated in a right-hand-drive passenger car with seatbelt fastened during calm supervision"
                loading="lazy"
                width="1000"
                height="750"
                className="w-full aspect-[16/9] object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-[#DCE3ED] shadow-sm bg-white">
              <img
                src="/images/beginner-controls.webp"
                alt="Adult beginner learner reviewing steering and dashboard controls inside a stationary car"
                loading="lazy"
                width="1000"
                height="750"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-[#DCE3ED] shadow-sm bg-white">
              <img
                src="/images/working-professional.webp"
                alt="Working professional practising calm hand positioning on a training vehicle steering wheel"
                loading="lazy"
                width="1000"
                height="750"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { CheckCircle2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const ADVANTAGES = [
  {
    title: 'Beginner-Centred Learning',
    description:
      'Training concepts that acknowledge different levels of familiarity and confidence.',
  },
  {
    title: 'Structured Lesson Progression',
    description:
      'Clearly organised learning stages that support supervised development.',
  },
  {
    title: 'Manual and Automatic Options',
    description:
      'Illustrative training programmes for different vehicle preferences.',
  },
  {
    title: 'Supportive Instruction',
    description:
      'A professional learning philosophy focused on respectful communication.',
  },
  {
    title: 'Road Safety Awareness',
    description:
      'Emphasis on responsible habits, observation and applicable traffic rules.',
  },
  {
    title: 'Flexible Training Concepts',
    description:
      'Example programmes and learning schedules designed around varied customer requirements.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="leo-section bg-white border-y border-[#DCE3ED]">
      <div className="leo-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5" data-aos="fade-right">
            <div className="relative rounded-2xl overflow-hidden border border-[#DCE3ED] shadow-md bg-[#EAF0FB]">
              <img
                src="/images/vehicle-refresher-int.webp"
                alt="Calm modern vehicle interior showing steering wheel and clear road visibility"
                loading="lazy"
                width="1000"
                height="667"
                className="w-full aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] object-cover"
              />
              <div className="p-5 bg-[#1A2941] text-white">
                <p className="font-tech text-xs uppercase tracking-wider text-[#F4C542]">
                  The Road to Confidence
                </p>
                <p className="mt-1 font-heading font-semibold text-base">
                  Patient guidance paired with structured safety habits.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <SectionHeading
              eyebrow="Why Choose LEO Driving School"
              title="A Better Learning Experience Begins with the Right Approach."
              description="Our demonstration academy focuses on clarity, safety awareness and steady learner comfort."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {ADVANTAGES.map((item, idx) => (
                <article
                  key={item.title}
                  data-aos="fade-up"
                  data-aos-delay={(idx % 2) * 70}
                  className="rounded-2xl bg-[#FAFBFD] border border-[#DCE3ED] p-5"
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <CheckCircle2 className="w-5 h-5 text-[#28956E] shrink-0" aria-hidden="true" />
                    <h3 className="font-heading font-bold text-base text-[#1A2941]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#647184] leading-relaxed">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

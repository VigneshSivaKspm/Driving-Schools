import {
  ShieldCheck,
  SmartphoneNfc,
  Gauge,
  Users,
  MoveHorizontal,
  TrafficCone,
  AlertOctagon,
  GraduationCap,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const SAFETY_PRINCIPLES = [
  {
    title: 'Seat Belt Awareness',
    description:
      'Encourage appropriate restraint use according to applicable rules and vehicle instructions.',
    icon: ShieldCheck,
  },
  {
    title: 'Avoiding Distractions',
    description:
      'Emphasise maintaining attention and avoiding distracting device use while driving.',
    icon: SmartphoneNfc,
  },
  {
    title: 'Responsible Speed',
    description:
      'Explain the importance of obeying applicable speed limits and adapting to road conditions.',
    icon: Gauge,
  },
  {
    title: 'Safe Road Sharing',
    description:
      'Encourage awareness of pedestrians, cyclists, motorcyclists and other road users.',
    icon: Users,
  },
  {
    title: 'Appropriate Following Distance',
    description:
      'Introduce the importance of maintaining suitable space around vehicles.',
    icon: MoveHorizontal,
  },
  {
    title: 'Traffic Signal Awareness',
    description:
      'Encourage attention to applicable signals and road directions.',
    icon: TrafficCone,
  },
  {
    title: 'Never Drive Impaired',
    description:
      'Emphasise that driving requires appropriate alertness and must not occur under impairment.',
    icon: AlertOctagon,
  },
  {
    title: 'Professional Instruction',
    description:
      'Explain the importance of appropriate supervised practical training.',
    icon: GraduationCap,
  },
];

export default function RoadSafety() {
  return (
    <section id="road-safety" className="leo-section bg-[#FAFBFD]">
      <div className="leo-container space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Road Safety Awareness"
              title="Good Driving Begins with Responsibility."
              description="Foundational road-safety awareness goes hand in hand with vehicle familiarity. Every responsible journey starts with alertness, restraint use and respect for everyone sharing the road."
            />
          </div>
          <div
            data-aos="fade-left"
            className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#DCE3ED] shadow-sm bg-white"
          >
            <img
              src="/images/road-safety-scene.webp"
              alt="Clean passenger vehicle instrument panel and cockpit visibility illustration"
              loading="lazy"
              width="1000"
              height="667"
              className="w-full aspect-[16/10] object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SAFETY_PRINCIPLES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                data-aos="fade-up"
                data-aos-delay={(idx % 4) * 70}
                className="bg-white rounded-2xl border border-[#DCE3ED] p-6 shadow-sm hover:border-[#2246A3]/40 transition-colors"
              >
                <div className="w-11 h-11 rounded-full bg-[#EAF0FB] text-[#2246A3] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-heading font-bold text-base sm:text-lg text-[#1A2941]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#647184] leading-relaxed">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

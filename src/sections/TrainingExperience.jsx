import { HeartHandshake, Route, ShieldCheck, Clock } from 'lucide-react';
import { TRAINING_PRINCIPLES } from '../data/courses';

const ICON_MAP = {
  HeartHandshake,
  Route,
  ShieldCheck,
  Clock,
};

export default function TrainingExperience() {
  return (
    <section className="py-12 sm:py-16 bg-white border-b border-[#DCE3ED]">
      <div className="leo-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRAINING_PRINCIPLES.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || ShieldCheck;
            return (
              <div
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={idx * 80}
                className="relative rounded-2xl bg-[#FAFBFD] border border-[#DCE3ED] p-6 hover:border-[#2246A3]/40 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-[#EAF0FB] text-[#2246A3] flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h2 className="font-heading font-bold text-lg text-[#1A2941]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm text-[#647184] leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="road-divider mt-12" aria-hidden="true" />
      </div>
    </section>
  );
}

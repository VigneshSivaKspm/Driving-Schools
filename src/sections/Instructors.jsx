import { Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import InstructorCard from '../components/InstructorCard';
import { INSTRUCTORS } from '../data/instructors';
import { BRAND_CONFIG } from '../config/brand';

export default function Instructors() {
  return (
    <section id="instructors" className="leo-section bg-[#FAFBFD]">
      <div className="leo-container space-y-12">
        <SectionHeading
          eyebrow="Meet The Driving Instructors"
          title="Guidance That Makes Learning More Comfortable."
          description="Explore four fictional demonstration instructor profiles representing calm, supportive training roles."
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INSTRUCTORS.map((instructor, idx) => (
            <InstructorCard
              key={instructor.id}
              instructor={instructor}
              aosDelay={idx * 80}
            />
          ))}
        </div>

        <div className="flex items-start gap-3 max-w-3xl mx-auto rounded-xl bg-[#FFF5D6] border border-[#F4C542]/50 px-5 py-4 text-sm text-[#1A2941]">
          <Info className="w-5 h-5 text-[#2246A3] shrink-0 mt-0.5" aria-hidden="true" />
          <p>{BRAND_CONFIG.notices.instructorsDisclaimer}</p>
        </div>
      </div>
    </section>
  );
}

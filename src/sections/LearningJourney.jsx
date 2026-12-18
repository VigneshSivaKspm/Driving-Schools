import { Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import LearningRoadmap from '../components/LearningRoadmap';

export default function LearningJourney() {
  return (
    <section id="learning-journey" className="leo-section bg-[#EAF0FB]/55 border-y border-[#DCE3ED]">
      <div className="leo-container space-y-12">
        <SectionHeading
          eyebrow="The Learning Journey"
          title="From Your First Lesson to Greater Confidence."
          description="A seven-stage educational roadmap showing how supervised beginner training progresses calmly from cabin orientation to assessment readiness awareness."
          align="center"
        />

        <LearningRoadmap />

        <div className="flex items-start gap-3 max-w-3xl mx-auto rounded-xl bg-white border border-[#DCE3ED] px-5 py-4 text-sm text-[#647184]">
          <Info className="w-5 h-5 text-[#2246A3] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            Learning progression remains dependent on individual development, supervised practice and appropriate professional assessment. No fixed pass outcome is implied at the end of the roadmap.
          </p>
        </div>
      </div>
    </section>
  );
}

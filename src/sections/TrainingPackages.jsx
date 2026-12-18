import SectionHeading from '../components/SectionHeading';
import CourseComparison from '../components/CourseComparison';

export default function TrainingPackages() {
  return (
    <section id="packages" className="leo-section bg-[#EAF0FB]/65 border-y border-[#DCE3ED]">
      <div className="leo-container space-y-12">
        <SectionHeading
          eyebrow="Featured Training Packages"
          title="A Learning Programme That Fits Your Goals."
          description="Compare four fictional demonstration training packages illustrating duration, sample session counts and structured progression themes."
          align="center"
        />

        <CourseComparison />
      </div>
    </section>
  );
}

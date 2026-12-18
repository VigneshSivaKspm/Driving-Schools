import SectionHeading from '../components/SectionHeading';
import CourseFinder from '../components/CourseFinder';

export default function FindYourCourse() {
  return (
    <section id="course-finder" className="leo-section bg-[#FAFBFD]">
      <div className="leo-container space-y-10">
        <SectionHeading
          eyebrow="Interactive Driving Course Finder"
          title="Not Sure Where to Begin?"
          description="Select your current familiarity, preferred transmission type and main learning objective to preview matching illustrative course concepts."
          align="center"
        />

        <CourseFinder />
      </div>
    </section>
  );
}

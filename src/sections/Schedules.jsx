import SectionHeading from '../components/SectionHeading';
import ScheduleDisplay from '../components/ScheduleDisplay';

export default function Schedules() {
  return (
    <section id="schedules" className="leo-section bg-[#EAF0FB]/55 border-y border-[#DCE3ED]">
      <div className="leo-container space-y-10">
        <SectionHeading
          eyebrow="Learning Schedule Experience"
          title="Explore a Schedule That Fits Your Routine."
          description="Preview illustrative morning, afternoon and evening session windows alongside weekday and weekend preference options."
          align="center"
        />

        <ScheduleDisplay />
      </div>
    </section>
  );
}

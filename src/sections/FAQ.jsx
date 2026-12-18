import SectionHeading from '../components/SectionHeading';
import FAQAccordion from '../components/FAQAccordion';

export default function FAQ() {
  return (
    <section id="faqs" className="leo-section bg-[#FAFBFD]">
      <div className="leo-container max-w-4xl space-y-10">
        <SectionHeading
          eyebrow="Frequently Asked Questions"
          title="Clear Answers About This Demonstration."
          description="Understand how courses, illustrative schedules, licensing procedures and demonstration controls are presented across LEO Driving School."
          align="center"
        />

        <FAQAccordion />
      </div>
    </section>
  );
}

import {
  UserCheck,
  IdCard,
  GraduationCap,
  FileText,
  ClipboardCheck,
  Building2,
  Info,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const LICENCE_CATEGORIES = [
  {
    title: 'Eligibility Considerations',
    description:
      'Minimum age and medical fitness conditions apply according to vehicle category and transport regulations.',
    icon: UserCheck,
  },
  {
    title: "Learner's Licence Information",
    description:
      'A provisional learner authorisation is generally required prior to supervised on-road driving practice.',
    icon: IdCard,
  },
  {
    title: 'Appropriate Training',
    description:
      'Structured supervised practice helps learners develop vehicle familiarity and road-rule awareness.',
    icon: GraduationCap,
  },
  {
    title: 'Required Documentation',
    description:
      'Identity, address, age verification and prescribed application forms are specified by official authorities.',
    icon: FileText,
  },
  {
    title: 'Applicable Driving Assessments',
    description:
      'Official tests evaluate road-rule knowledge and practical vehicle control under regulatory guidelines.',
    icon: ClipboardCheck,
  },
  {
    title: 'Official Licence Application Procedures',
    description:
      'Final application, fee submission and issuance are conducted exclusively through authorised government channels.',
    icon: Building2,
  },
];

export default function LicenceInformation() {
  return (
    <section id="licence-info" className="leo-section bg-[#FAFBFD]">
      <div className="leo-container space-y-10">
        <SectionHeading
          eyebrow="Driving Licence and Assessment Information"
          title="Understand the Licensing Journey."
          description="Learning to drive and obtaining a driving licence involve applicable official requirements set by transport authorities."
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {LICENCE_CATEGORIES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 70}
                className="bg-white rounded-2xl border border-[#DCE3ED] p-6 shadow-sm"
              >
                <div className="w-11 h-11 rounded-full bg-[#EAF0FB] text-[#2246A3] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-heading font-bold text-lg text-[#1A2941]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#647184] leading-relaxed">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="flex items-start gap-3 rounded-2xl bg-[#EAF0FB] border border-[#DCE3ED] p-5 sm:p-6 text-sm text-[#1A2941]">
          <Info className="w-5 h-5 text-[#2246A3] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>Educational Presentation Notice:</strong> Licensing requirements vary according to jurisdiction, vehicle category and current regulations. Please consult current official transport department information for authoritative procedures. LEO Driving School does not issue driving licences, guarantee assessment approval or claim government-authorised status.
          </p>
        </div>
      </div>
    </section>
  );
}

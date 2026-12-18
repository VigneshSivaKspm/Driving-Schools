import { Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const COMPARISON_ROWS = [
  {
    consideration: 'Transmission Concept',
    manual: 'Driver-operated gear selection',
    automatic: 'Automatic transmission operation',
  },
  {
    consideration: 'Clutch Pedal',
    manual: 'Typically present',
    automatic: 'Typically absent in conventional automatic cars',
  },
  {
    consideration: 'Training Focus',
    manual: 'Manual control familiarity and coordination',
    automatic: 'Automatic control familiarity',
  },
  {
    consideration: 'Learning Experience',
    manual: 'Depends on individual preferences',
    automatic: 'Depends on individual preferences',
  },
  {
    consideration: 'Suitable Programme',
    manual: 'Manual Driving Course',
    automatic: 'Automatic Driving Course',
  },
];

export default function TransmissionComparison() {
  return (
    <section id="transmission-options" className="leo-section bg-[#FAFBFD]">
      <div className="leo-container space-y-12">
        <SectionHeading
          eyebrow="Manual vs Automatic Driving"
          title="Understand Your Training Options."
          description="Compare manual and automatic vehicle concepts side by side. The right choice depends on your personal requirements, the car you plan to drive and applicable licensing considerations."
          align="center"
        />

        {/* Matching Interior Visual Pair */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <figure
            data-aos="fade-right"
            className="bg-white rounded-2xl border border-[#DCE3ED] overflow-hidden shadow-sm"
          >
            <div className="aspect-[16/10] overflow-hidden bg-[#EAF0FB]">
              <img
                src="/images/manual-interior.webp"
                alt="Manual transmission gear stick and center console inside a training vehicle"
                loading="lazy"
                width="1000"
                height="667"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="p-5 sm:p-6">
              <span className="font-tech text-xs font-semibold uppercase tracking-wider text-[#2246A3]">
                Manual Vehicle Concept
              </span>
              <h3 className="mt-1 font-heading font-bold text-lg text-[#1A2941]">
                Manual Gear Selector &amp; Three-Pedal Arrangement
              </h3>
              <p className="mt-1.5 text-sm text-[#647184]">
                Illustrates manual gear selection alongside clutch, brake and accelerator coordination concepts covered under supervision.
              </p>
            </figcaption>
          </figure>

          <figure
            data-aos="fade-left"
            className="bg-white rounded-2xl border border-[#DCE3ED] overflow-hidden shadow-sm"
          >
            <div className="aspect-[16/10] overflow-hidden bg-[#EAF0FB]">
              <img
                src="/images/automatic-interior.webp"
                alt="Automatic transmission P-R-N-D gear selector inside a modern car"
                loading="lazy"
                width="1000"
                height="667"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="p-5 sm:p-6">
              <span className="font-tech text-xs font-semibold uppercase tracking-wider text-[#28956E]">
                Automatic Vehicle Concept
              </span>
              <h3 className="mt-1 font-heading font-bold text-lg text-[#1A2941]">
                Automatic Gear Selector &amp; Two-Pedal Controls
              </h3>
              <p className="mt-1.5 text-sm text-[#647184]">
                Shows a conventional automatic selector (P-R-N-D) with brake and accelerator pedals, without a separate clutch pedal.
              </p>
            </figcaption>
          </figure>
        </div>

        {/* Comparison Table */}
        <div
          data-aos="fade-up"
          className="bg-white rounded-2xl border border-[#DCE3ED] overflow-hidden shadow-sm"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[580px]">
              <thead>
                <tr className="bg-[#1A2941] text-white text-xs font-tech uppercase tracking-wider">
                  <th scope="col" className="py-4 px-6 font-semibold">
                    Training Consideration
                  </th>
                  <th scope="col" className="py-4 px-6 font-semibold">
                    Manual Vehicle
                  </th>
                  <th scope="col" className="py-4 px-6 font-semibold">
                    Automatic Vehicle
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DCE3ED] text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.consideration} className="hover:bg-[#FAFBFD]">
                    <th scope="row" className="py-4 px-6 font-heading font-bold text-[#1A2941]">
                      {row.consideration}
                    </th>
                    <td className="py-4 px-6 text-[#202B3A]">{row.manual}</td>
                    <td className="py-4 px-6 text-[#202B3A]">{row.automatic}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex items-start gap-3 rounded-xl bg-[#EAF0FB] border border-[#DCE3ED] px-5 py-4 text-sm text-[#1A2941]">
          <Info className="w-5 h-5 text-[#2246A3] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            Choosing between manual and automatic training depends on individual requirements, the intended vehicle and applicable licensing considerations. This comparison is educational and does not replace supervised instruction.
          </p>
        </div>
      </div>
    </section>
  );
}

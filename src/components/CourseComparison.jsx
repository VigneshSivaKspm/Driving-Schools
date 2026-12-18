import { Check, Info } from 'lucide-react';
import { TRAINING_PACKAGES } from '../data/packages';
import { BRAND_CONFIG } from '../config/brand';

export default function CourseComparison() {
  return (
    <div className="space-y-8">
      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {TRAINING_PACKAGES.map((pkg, idx) => (
          <article
            key={pkg.id}
            data-aos="fade-in"
            data-aos-delay={idx * 80}
            className={`rounded-2xl p-6 flex flex-col justify-between transition-all ${
              pkg.highlighted
                ? 'bg-[#1A2941] text-white border-2 border-[#2246A3] shadow-xl'
                : 'bg-white text-[#202B3A] border border-[#DCE3ED] shadow-sm hover:shadow-md'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span
                  className={`font-tech text-xs font-semibold px-3 py-1 rounded-full ${
                    pkg.highlighted
                      ? 'bg-[#F4C542] text-[#1A2941]'
                      : 'bg-[#EAF0FB] text-[#2246A3]'
                  }`}
                >
                  {pkg.badge}
                </span>
                <span
                  className={`font-tech text-xs ${
                    pkg.highlighted ? 'text-slate-300' : 'text-[#647184]'
                  }`}
                >
                  Demo Fee
                </span>
              </div>

              <h3
                className={`font-heading font-bold text-xl ${
                  pkg.highlighted ? 'text-white' : 'text-[#1A2941]'
                }`}
              >
                {pkg.name}
              </h3>

              <div className="mt-4 flex items-baseline gap-2">
                <span
                  className={`font-heading font-extrabold text-3xl ${
                    pkg.highlighted ? 'text-[#F4C542]' : 'text-[#2246A3]'
                  }`}
                >
                  {pkg.fee}
                </span>
                <span
                  className={`font-tech text-xs ${
                    pkg.highlighted ? 'text-slate-300' : 'text-[#647184]'
                  }`}
                >
                  illustrative
                </span>
              </div>

              <div
                className={`mt-4 grid grid-cols-2 gap-2 rounded-xl p-3 text-xs font-tech ${
                  pkg.highlighted ? 'bg-white/10 text-slate-100' : 'bg-[#FAFBFD] border border-[#DCE3ED]'
                }`}
              >
                <div>
                  <span className="block opacity-75">Illustrative Duration</span>
                  <strong className="text-sm font-semibold">{pkg.duration}</strong>
                </div>
                <div>
                  <span className="block opacity-75">Sample Sessions</span>
                  <strong className="text-sm font-semibold">{pkg.sessions}</strong>
                </div>
              </div>

              <p
                className={`mt-4 text-sm leading-relaxed ${
                  pkg.highlighted ? 'text-slate-200' : 'text-[#647184]'
                }`}
              >
                {pkg.summary}
              </p>

              <ul className="mt-5 space-y-2.5">
                {pkg.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm">
                    <Check
                      className={`w-4 h-4 mt-0.5 shrink-0 ${
                        pkg.highlighted ? 'text-[#F4C542]' : 'text-[#28956E]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="#contact"
              className={`mt-7 inline-flex items-center justify-center w-full px-4 py-3 rounded-xl font-heading font-semibold text-sm transition-colors ${
                pkg.highlighted
                  ? 'bg-[#2246A3] text-white hover:bg-[#1B3987]'
                  : 'bg-[#EAF0FB] text-[#2246A3] hover:bg-[#2246A3] hover:text-white'
              }`}
            >
              Explore Programme
            </a>
          </article>
        ))}
      </div>

      {/* Clear Accessible Comparison Table */}
      <div
        data-aos="fade-up"
        className="bg-white rounded-2xl border border-[#DCE3ED] overflow-hidden shadow-sm"
      >
        <div className="px-6 py-4 bg-[#FAFBFD] border-b border-[#DCE3ED] flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-heading font-bold text-base sm:text-lg text-[#1A2941]">
            Side-by-Side Programme Comparison (Illustrative)
          </h3>
          <span className="font-tech text-xs text-[#647184]">
            Fictional demonstration figures
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[620px]">
            <thead>
              <tr className="border-b border-[#DCE3ED] bg-[#EAF0FB]/60 text-xs font-tech uppercase tracking-wider text-[#1A2941]">
                <th scope="col" className="py-3.5 px-6 font-semibold">
                  Programme
                </th>
                <th scope="col" className="py-3.5 px-6 font-semibold">
                  Illustrative Duration
                </th>
                <th scope="col" className="py-3.5 px-6 font-semibold">
                  Sample Sessions
                </th>
                <th scope="col" className="py-3.5 px-6 font-semibold">
                  Demonstration Fee
                </th>
                <th scope="col" className="py-3.5 px-6 font-semibold">
                  Primary Focus
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCE3ED] text-sm">
              {TRAINING_PACKAGES.map((pkg) => (
                <tr key={pkg.id} className="hover:bg-[#FAFBFD] transition-colors">
                  <th scope="row" className="py-4 px-6 font-heading font-bold text-[#1A2941]">
                    {pkg.name}
                  </th>
                  <td className="py-4 px-6 font-tech text-[#202B3A]">{pkg.duration}</td>
                  <td className="py-4 px-6 font-tech text-[#202B3A]">{pkg.sessions}</td>
                  <td className="py-4 px-6 font-heading font-bold text-[#2246A3]">{pkg.fee}</td>
                  <td className="py-4 px-6 text-[#647184]">{pkg.features[0]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mandatory Notice */}
      <div className="flex items-start gap-3 rounded-xl bg-[#FFF5D6] border border-[#F4C542]/50 px-5 py-4 text-sm text-[#1A2941]">
        <Info className="w-5 h-5 text-[#2246A3] shrink-0 mt-0.5" aria-hidden="true" />
        <p>{BRAND_CONFIG.notices.feesDisclaimer}</p>
      </div>
    </div>
  );
}

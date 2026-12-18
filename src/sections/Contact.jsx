import { MapPin, Phone, Mail, Clock, Info, Navigation } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import DemoEnquiry from '../components/DemoEnquiry';
import { BRAND_CONFIG } from '../config/brand';

export default function Contact() {
  return (
    <section id="contact" className="leo-section bg-[#EAF0FB]/60 border-t border-[#DCE3ED]">
      <div className="leo-container space-y-12">
        <SectionHeading
          eyebrow="Contact and Driving Course Enquiry"
          title="Let's Begin Your Learning Journey."
          description="Review the demonstration contact details and static course enquiry preview below."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Demonstration Contact Details + Static Location Placeholder */}
          <div data-aos="fade-right" className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-[#DCE3ED] p-6 sm:p-8 shadow-sm space-y-5">
              <div>
                <span className="font-tech text-xs font-semibold uppercase tracking-wider text-[#2246A3]">
                  Demonstration Contact Placeholders
                </span>
                <h3 className="mt-1 font-heading font-bold text-xl text-[#1A2941]">
                  {BRAND_CONFIG.businessName}
                </h3>
              </div>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#EAF0FB] text-[#2246A3] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block font-tech text-xs text-[#647184]">Location (Demo)</span>
                    <span className="font-semibold text-[#1A2941]">
                      {BRAND_CONFIG.contact.location}
                    </span>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#EAF0FB] text-[#2246A3] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block font-tech text-xs text-[#647184]">Phone (Placeholder)</span>
                    <span className="font-semibold font-tech text-[#1A2941]">
                      {BRAND_CONFIG.contact.phone}
                    </span>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#EAF0FB] text-[#2246A3] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block font-tech text-xs text-[#647184]">Sample Email</span>
                    <span className="font-semibold font-tech text-[#1A2941]">
                      {BRAND_CONFIG.contact.email}
                    </span>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#EAF0FB] text-[#2246A3] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block font-tech text-xs text-[#647184]">
                      Illustrative Operating Hours
                    </span>
                    <span className="font-semibold text-[#1A2941]">
                      {BRAND_CONFIG.contact.hours}
                    </span>
                  </div>
                </li>
              </ul>

              <div className="flex items-start gap-2.5 rounded-xl bg-[#FFF5D6] border border-[#F4C542]/50 p-3.5 text-xs text-[#1A2941]">
                <Info className="w-4 h-4 text-[#2246A3] shrink-0 mt-0.5" aria-hidden="true" />
                <p>{BRAND_CONFIG.contact.placeholderNotice}</p>
              </div>
            </div>

            {/* Static Training-Centre Location Placeholder (No Live Map) */}
            <div className="bg-[#1A2941] text-white rounded-2xl border border-[#DCE3ED] p-6 shadow-sm relative overflow-hidden">
              <div
                className="pointer-events-none absolute inset-0 opacity-15"
                style={{
                  backgroundImage:
                    'radial-gradient(#F4C542 1.5px, transparent 1.5px)',
                  backgroundSize: '20px 20px',
                }}
                aria-hidden="true"
              />
              <div className="relative z-10 space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 font-tech text-xs text-[#F4C542]">
                  <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Static Training-Centre Location Preview</span>
                </div>
                <h4 className="font-heading font-bold text-lg text-white">
                  Sample Driving Training Centre
                </h4>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Tamil Nadu, India — Illustrative training lounge &amp; controlled vehicle familiarisation bay placeholder. No live map tracking or physical branch claim is represented.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Static Non-Submitting Demo Enquiry Interface */}
          <div data-aos="fade-left" className="lg:col-span-7">
            <DemoEnquiry />
          </div>
        </div>
      </div>
    </section>
  );
}

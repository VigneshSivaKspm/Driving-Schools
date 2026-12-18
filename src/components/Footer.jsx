import { Mail, MapPin, Phone, Clock, Globe, Share2, MessageSquare } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import DeveloperCredit from './DeveloperCredit';

const FOOTER_COURSES = [
  { label: 'Beginner Driving', href: '#courses' },
  { label: 'Manual Driving', href: '#courses' },
  { label: 'Automatic Driving', href: '#courses' },
  { label: 'Refresher Driving', href: '#courses' },
  { label: 'Parking Familiarisation', href: '#courses' },
  { label: 'City Driving Awareness', href: '#courses' },
];

const FOOTER_RESOURCES = [
  { label: 'Learning Journey', href: '#learning-journey' },
  { label: 'Road Safety', href: '#road-safety' },
  { label: 'Traffic Sign Awareness', href: '#road-signs' },
  { label: 'Training Vehicles', href: '#training-vehicles' },
  { label: 'Licence Information', href: '#licence-info' },
  { label: 'FAQs', href: '#faqs' },
];

export default function Footer() {
  return (
    <footer
      data-aos="fade-in"
      className="bg-[#142033] text-slate-300 pt-16 pb-8 border-t border-white/10"
    >
      <div className="leo-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
          {/* Column 1 — Brand */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" className="inline-flex items-center gap-3 focus-visible:outline-none">
              <div className="bg-white rounded-xl p-1.5 shadow-sm">
                <img
                  src={BRAND_CONFIG.logo.localPath}
                  onError={(e) => {
                    e.currentTarget.src = BRAND_CONFIG.logo.officialUrl;
                  }}
                  alt={BRAND_CONFIG.logo.alt}
                  className="h-10 w-auto object-contain"
                />
              </div>
              <div>
                <span className="block font-heading font-extrabold text-lg text-white leading-tight">
                  {BRAND_CONFIG.businessName}
                </span>
                <span className="block font-tech text-xs text-[#F4C542] mt-0.5">
                  {BRAND_CONFIG.tagline}
                </span>
              </div>
            </a>

            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              A demonstration driving education academy showcasing beginner learning, vehicle familiarity, supervised training concepts and responsible road awareness.
            </p>
          </div>

          {/* Column 2 — Driving Courses */}
          <div className="lg:col-span-2">
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-white mb-4">
              Driving Courses
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_COURSES.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-slate-300 hover:text-[#F4C542] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Learning Resources */}
          <div className="lg:col-span-3">
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-white mb-4">
              Learning Resources
            </h3>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_RESOURCES.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-slate-300 hover:text-[#F4C542] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-white">
              Demonstration Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F4C542] shrink-0 mt-1" aria-hidden="true" />
                <span>{BRAND_CONFIG.contact.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F4C542] shrink-0" aria-hidden="true" />
                <span className="font-tech">{BRAND_CONFIG.contact.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F4C542] shrink-0" aria-hidden="true" />
                <span className="font-tech">{BRAND_CONFIG.contact.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#F4C542] shrink-0 mt-1" aria-hidden="true" />
                <span>{BRAND_CONFIG.contact.hours}</span>
              </li>
            </ul>

            <div className="pt-2">
              <p className="font-tech text-[11px] uppercase tracking-wider text-slate-400 mb-2">
                Demo Social Placeholders
              </p>
              <div className="flex items-center gap-2.5">
                <span
                  aria-label="Website placeholder icon"
                  className="w-9 h-9 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center text-slate-300"
                >
                  <Globe className="w-4 h-4" aria-hidden="true" />
                </span>
                <span
                  aria-label="Share placeholder icon"
                  className="w-9 h-9 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center text-slate-300"
                >
                  <Share2 className="w-4 h-4" aria-hidden="true" />
                </span>
                <span
                  aria-label="Message placeholder icon"
                  className="w-9 h-9 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center text-slate-300"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Road-inspired divider */}
        <div className="road-divider opacity-25 my-6" aria-hidden="true" />

        {/* Legal & Demonstration Disclaimer */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>Copyright © 2026 {BRAND_CONFIG.businessName}</span>
            <span>Privacy Policy — Demo</span>
            <span>Terms and Conditions — Demo</span>
          </div>
          <p className="max-w-2xl leading-relaxed text-slate-300">
            {BRAND_CONFIG.notices.siteDisclaimer}
          </p>
        </div>

        {/* Mandatory Developer Attribution */}
        <DeveloperCredit />
      </div>
    </footer>
  );
}

import { useEffect, useState } from 'react';
import { Menu, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import MobileMenu from './MobileMenu';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Utility Bar */}
      <div className="bg-[#1A2941] text-slate-200 text-xs border-b border-white/10">
        <div className="leo-container py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-[#F4C542]" aria-hidden="true" />
              <span>{BRAND_CONFIG.utilityBar[0]}</span>
            </span>
            <span className="hidden sm:inline-block text-slate-400" aria-hidden="true">
              •
            </span>
            <span className="hidden sm:inline-block">{BRAND_CONFIG.utilityBar[1]}</span>
          </div>
          <a
            href={`mailto:${BRAND_CONFIG.contact.email}`}
            className="inline-flex items-center gap-1.5 text-slate-100 hover:text-[#F4C542] transition-colors font-tech"
          >
            <Mail className="w-3.5 h-3.5 text-[#F4C542]" aria-hidden="true" />
            <span>{BRAND_CONFIG.contact.email}</span>
          </a>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#DCE3ED] transition-all duration-300 ${
          scrolled ? 'shadow-md py-2.5' : 'py-3.5'
        }`}
      >
        <div className="leo-container flex items-center justify-between gap-4">
          <a
            href="#home"
            className="flex items-center gap-3 shrink-0 group focus-visible:outline-none"
          >
            <img
              src={BRAND_CONFIG.logo.localPath}
              onError={(e) => {
                e.currentTarget.src = BRAND_CONFIG.logo.officialUrl;
              }}
              alt={BRAND_CONFIG.logo.alt}
              className={`w-auto object-contain transition-all duration-300 ${
                scrolled ? 'h-9 sm:h-10' : 'h-11 sm:h-12'
              }`}
            />
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-base sm:text-lg text-[#1A2941] tracking-tight leading-none">
                {BRAND_CONFIG.businessName}
              </span>
              <span className="hidden sm:inline-block font-tech text-[11px] text-[#647184] mt-1">
                {BRAND_CONFIG.tagline}
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main navigation">
            {BRAND_CONFIG.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 rounded-lg text-sm font-heading font-semibold text-[#202B3A] hover:text-[#2246A3] hover:bg-[#EAF0FB]/70 transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#courses"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2246A3] text-white font-heading font-semibold text-sm hover:bg-[#1B3987] transition-all shadow-sm whitespace-nowrap"
            >
              <span>Explore Driving Courses</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-xl border border-[#DCE3ED] bg-[#FAFBFD] text-[#1A2941] hover:bg-[#EAF0FB] transition-colors"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

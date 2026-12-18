import { useEffect } from 'react';
import { X, ArrowRight, Mail } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

export default function MobileMenu({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div
        className="fixed inset-0 bg-[#142033]/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-2xl border-l border-[#DCE3ED] flex flex-col justify-between overflow-y-auto">
        <div>
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#DCE3ED] bg-[#FAFBFD]">
            <a
              href="#home"
              onClick={onClose}
              className="flex items-center gap-3 focus-visible:outline-none"
            >
              <img
                src={BRAND_CONFIG.logo.localPath}
                onError={(e) => {
                  e.currentTarget.src = BRAND_CONFIG.logo.officialUrl;
                }}
                alt={BRAND_CONFIG.logo.alt}
                className="h-10 w-auto object-contain shrink-0"
              />
              <span className="font-heading font-bold text-base text-[#1A2941] leading-tight">
                {BRAND_CONFIG.businessName}
              </span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-[#1A2941] hover:bg-[#EAF0FB] transition-colors"
              aria-label="Close navigation menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="px-5 py-6" aria-label="Mobile sections">
            <ul className="space-y-1.5">
              {BRAND_CONFIG.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={onClose}
                    className="flex items-center justify-between px-4 py-3 rounded-xl font-heading font-semibold text-base text-[#202B3A] hover:bg-[#EAF0FB] hover:text-[#2246A3] transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#647184]" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="p-5 border-t border-[#DCE3ED] bg-[#FAFBFD] space-y-4">
          <div className="text-xs text-[#647184] space-y-1 font-tech">
            <p className="font-semibold text-[#1A2941]">{BRAND_CONFIG.utilityBar[0]}</p>
            <p className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#2246A3]" aria-hidden="true" />
              <span>{BRAND_CONFIG.contact.email} (Demo)</span>
            </p>
          </div>
          <a
            href="#contact"
            onClick={onClose}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#2246A3] text-white font-heading font-semibold text-sm hover:bg-[#1B3987] transition-colors"
          >
            <span>Request Course Enquiry — Demo</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

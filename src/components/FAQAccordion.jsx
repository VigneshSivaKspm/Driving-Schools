import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/faqs';

export default function FAQAccordion() {
  const [openId, setOpenId] = useState(FAQS[0].id);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-3">
      {FAQS.map((item, idx) => {
        const isOpen = openId === item.id;
        const buttonId = `faq-btn-${item.id}`;
        const panelId = `faq-panel-${item.id}`;

        return (
          <div
            key={item.id}
            data-aos="fade-up"
            data-aos-delay={Math.min(idx * 40, 200)}
            className={`rounded-2xl border transition-colors ${
              isOpen
                ? 'bg-white border-[#2246A3]/40 shadow-sm'
                : 'bg-white border-[#DCE3ED] hover:border-[#2246A3]/30'
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
              >
                <span className="font-heading font-bold text-base sm:text-lg text-[#1A2941] leading-snug">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#2246A3] shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              data-open={isOpen}
              className="accordion-panel"
            >
              <div className="accordion-inner">
                <p className="px-5 sm:px-6 pb-5 text-sm sm:text-base text-[#647184] leading-relaxed border-t border-[#DCE3ED]/60 pt-3.5">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

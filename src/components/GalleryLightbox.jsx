import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function GalleryLightbox({ items, activeIndex, onClose, onNavigate }) {
  useEffect(() => {
    if (activeIndex === null) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + items.length) % items.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, items.length, onClose, onNavigate]);

  if (activeIndex === null || !items[activeIndex]) return null;

  const current = items[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#142033]/90 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery preview: ${current.caption}`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#1A2941] rounded-2xl border border-white/15 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 text-white">
          <span className="font-tech text-xs text-[#F4C542]">
            Illustrative Scene {activeIndex + 1} of {items.length}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close gallery lightbox"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative bg-black flex items-center justify-center max-h-[70vh]">
          <img
            src={current.image}
            alt={current.alt}
            className="w-full max-h-[70vh] object-contain"
          />

          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#142033]/80 text-white hover:bg-[#2246A3] transition-colors cursor-pointer"
            aria-label="Previous gallery image"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % items.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#142033]/80 text-white hover:bg-[#2246A3] transition-colors cursor-pointer"
            aria-label="Next gallery image"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-4 bg-[#1A2941] text-white">
          <p className="font-heading font-semibold text-base">{current.caption}</p>
          <p className="mt-1 text-xs text-slate-300 font-tech">
            Illustrative photography depicting supervised demonstration learning concepts.
          </p>
        </div>
      </div>
    </div>
  );
}

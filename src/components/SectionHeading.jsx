import { BRAND_CONFIG } from '../config/brand';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
  className = '',
}) {
  const alignClasses =
    align === 'center' ? 'text-center mx-auto max-w-3xl' : 'text-left max-w-2xl';

  return (
    <div className={`${alignClasses} ${className}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 font-tech text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full mb-4 ${
            dark
              ? 'bg-white/10 text-[#F4C542] border border-white/15'
              : 'bg-[#EAF0FB] text-[#2246A3] border border-[#DCE3ED]'
          }`}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{
              backgroundColor: dark
                ? BRAND_CONFIG.palette.accent
                : BRAND_CONFIG.palette.primary,
            }}
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        className={`font-heading font-bold tracking-tight leading-tight text-2xl sm:text-3xl lg:text-4xl ${
          dark ? 'text-white' : 'text-[#1A2941]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            dark ? 'text-slate-200' : 'text-[#647184]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

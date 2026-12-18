import { BRAND_CONFIG } from '../config/brand';

export default function DeveloperCredit() {
  const { prefix, name, url } = BRAND_CONFIG.developer;

  return (
    <div className="border-t border-white/10 mt-10 pt-7 pb-2 text-center">
      <p className="text-sm sm:text-base font-semibold tracking-wide text-slate-300 whitespace-nowrap">
        <span>{prefix} </span>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="legendary-one-credit-link font-bold"
          aria-label="Visit Legendary One official website"
        >
          {name}
        </a>
      </p>
    </div>
  );
}

// Standard geometric traffic-sign illustrations following Indian/Vienna Convention shapes

export function RoadSignGraphic({ shapeType, className = 'w-20 h-20' }) {
  switch (shapeType) {
    case 'octagon-stop':
      return (
        <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Octagonal STOP road sign">
          <polygon
            points="30,6 70,6 94,30 94,70 70,94 30,94 6,70 6,30"
            fill="#C81E1E"
            stroke="#FFFFFF"
            strokeWidth="4"
          />
          <polygon
            points="31,10 69,10 90,31 90,69 69,90 31,90 10,69 10,31"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.5"
          />
          <text
            x="50"
            y="58"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="23"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            STOP
          </text>
        </svg>
      );

    case 'circle-no-entry':
      return (
        <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Circular No Entry road sign">
          <circle cx="50" cy="50" r="44" fill="#C81E1E" stroke="#1A2941" strokeWidth="2" />
          <rect x="20" y="42" width="60" height="16" rx="3" fill="#FFFFFF" />
        </svg>
      );

    case 'circle-speed':
      return (
        <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Circular Speed Limit 40 road sign">
          <circle cx="50" cy="50" r="42" fill="#FFFFFF" stroke="#C81E1E" strokeWidth="10" />
          <text
            x="50"
            y="60"
            textAnchor="middle"
            fill="#1A2941"
            fontSize="32"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            40
          </text>
        </svg>
      );

    case 'circle-no-parking':
      return (
        <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Circular No Parking road sign">
          <circle cx="50" cy="50" r="42" fill="#2246A3" stroke="#C81E1E" strokeWidth="10" />
          <text
            x="50"
            y="63"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="40"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            P
          </text>
          <line x1="22" y1="22" x2="78" y2="78" stroke="#C81E1E" strokeWidth="9" strokeLinecap="round" />
        </svg>
      );

    case 'triangle-pedestrian':
      return (
        <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Triangular Pedestrian Crossing Ahead sign">
          <polygon
            points="50,8 94,88 6,88"
            fill="#FFFFFF"
            stroke="#C81E1E"
            strokeWidth="8"
            strokeLinejoin="round"
          />
          <circle cx="50" cy="40" r="4.5" fill="#1A2941" />
          <path
            d="M49 46 L45 62 L39 74 M49 52 L58 63 L61 74 M42 54 L57 50"
            stroke="#1A2941"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <line x1="28" y1="79" x2="72" y2="79" stroke="#1A2941" strokeWidth="3" strokeDasharray="6 5" />
        </svg>
      );

    case 'triangle-intersection':
      return (
        <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Triangular Road Intersection Ahead sign">
          <polygon
            points="50,8 94,88 6,88"
            fill="#FFFFFF"
            stroke="#C81E1E"
            strokeWidth="8"
            strokeLinejoin="round"
          />
          <line x1="50" y1="36" x2="50" y2="76" stroke="#1A2941" strokeWidth="7" strokeLinecap="round" />
          <line x1="33" y1="56" x2="67" y2="56" stroke="#1A2941" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );

    case 'triangle-works':
      return (
        <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Triangular Road Works warning sign">
          <polygon
            points="50,8 94,88 6,88"
            fill="#FFFFFF"
            stroke="#C81E1E"
            strokeWidth="8"
            strokeLinejoin="round"
          />
          <circle cx="45" cy="42" r="4.5" fill="#1A2941" />
          <path
            d="M44 48 L39 65 L35 76 M44 54 L56 62 L63 76 M42 52 L58 46"
            stroke="#1A2941"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <polygon points="56,77 72,77 64,66" fill="#1A2941" />
        </svg>
      );

    case 'triangle-school':
      return (
        <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Triangular School Zone warning sign">
          <polygon
            points="50,8 94,88 6,88"
            fill="#FFFFFF"
            stroke="#C81E1E"
            strokeWidth="8"
            strokeLinejoin="round"
          />
          <circle cx="42" cy="45" r="4" fill="#1A2941" />
          <circle cx="58" cy="49" r="3.5" fill="#1A2941" />
          <path
            d="M42 50 L39 66 L36 76 M42 55 L48 64 L48 76 M58 53 L55 66 L53 76 M58 56 L63 65 L65 76 M47 56 L55 56"
            stroke="#1A2941"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );

    case 'rect-parking':
      return (
        <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Informatory Parking sign">
          <rect x="12" y="10" width="76" height="80" rx="10" fill="#2246A3" stroke="#FFFFFF" strokeWidth="3" />
          <text
            x="50"
            y="67"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="50"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            P
          </text>
        </svg>
      );

    case 'rect-hospital':
      return (
        <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Informatory Hospital Direction sign">
          <rect x="12" y="10" width="76" height="80" rx="10" fill="#2246A3" stroke="#FFFFFF" strokeWidth="3" />
          <rect x="26" y="24" width="48" height="52" rx="6" fill="#FFFFFF" />
          <rect x="44" y="34" width="12" height="32" fill="#C81E1E" />
          <rect x="34" y="44" width="32" height="12" fill="#C81E1E" />
        </svg>
      );

    case 'rect-fuel':
      return (
        <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Informatory Fuel Station sign">
          <rect x="12" y="10" width="76" height="80" rx="10" fill="#2246A3" stroke="#FFFFFF" strokeWidth="3" />
          <rect x="26" y="22" width="48" height="56" rx="6" fill="#FFFFFF" />
          <rect x="36" y="32" width="22" height="34" rx="3" fill="#1A2941" />
          <rect x="40" y="36" width="14" height="10" fill="#FFFFFF" />
          <path d="M58 40 L64 40 L64 60 L60 60" stroke="#1A2941" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'rect-direction':
    default:
      return (
        <svg viewBox="0 0 100 100" className={className} role="img" aria-label="Informatory Directional Information sign">
          <rect x="10" y="16" width="80" height="68" rx="10" fill="#28956E" stroke="#FFFFFF" strokeWidth="3" />
          <path d="M26 42 L68 42 M58 32 L68 42 L58 52" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <line x1="26" y1="64" x2="62" y2="64" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function RoadSignCard({ sign }) {
  return (
    <div className="bg-white rounded-2xl border border-[#DCE3ED] p-5 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-all">
      <div className="w-24 h-24 rounded-2xl bg-[#FAFBFD] border border-[#DCE3ED] flex items-center justify-center p-2 mb-4">
        <RoadSignGraphic shapeType={sign.shapeType} className="w-18 h-18" />
      </div>
      <h4 className="font-heading font-bold text-base text-[#1A2941]">{sign.name}</h4>
      <p className="mt-2 text-xs sm:text-sm text-[#647184] leading-relaxed">{sign.summary}</p>
    </div>
  );
}

import { useState } from 'react';
import { Car, CheckCircle2 } from 'lucide-react';

export default function VehicleCard({ vehicle, aosDelay = 0 }) {
  const [view, setView] = useState('exterior');

  const activeImage =
    view === 'exterior' ? vehicle.exteriorImage : vehicle.interiorImage;
  const activeAlt =
    view === 'exterior' ? vehicle.exteriorAlt : vehicle.interiorAlt;

  return (
    <article
      data-aos="fade-up"
      data-aos-delay={aosDelay}
      className="group bg-white rounded-2xl border border-[#DCE3ED] overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#EAF0FB]">
        <img
          src={activeImage}
          alt={activeAlt}
          loading="lazy"
          width="1000"
          height="667"
          className="w-full h-full object-cover leo-img-zoom"
        />
        <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#1A2941]/90 text-[#F4C542] font-tech text-xs font-semibold">
          {vehicle.badge}
        </span>
      </div>

      {/* Exterior / Interior Switcher */}
      <div className="px-6 pt-4 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setView('exterior')}
          aria-pressed={view === 'exterior'}
          className={`flex-1 py-2 px-3 rounded-lg font-tech text-xs font-semibold border transition-colors cursor-pointer ${
            view === 'exterior'
              ? 'bg-[#2246A3] text-white border-[#2246A3]'
              : 'bg-[#FAFBFD] text-[#647184] border-[#DCE3ED] hover:text-[#1A2941]'
          }`}
        >
          Exterior View
        </button>
        <button
          type="button"
          onClick={() => setView('interior')}
          aria-pressed={view === 'interior'}
          className={`flex-1 py-2 px-3 rounded-lg font-tech text-xs font-semibold border transition-colors cursor-pointer ${
            view === 'interior'
              ? 'bg-[#2246A3] text-white border-[#2246A3]'
              : 'bg-[#FAFBFD] text-[#647184] border-[#DCE3ED] hover:text-[#1A2941]'
          }`}
        >
          Interior View
        </button>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-tech text-[#2246A3] font-semibold">
            <Car className="w-4 h-4" aria-hidden="true" />
            <span>{vehicle.focus}</span>
          </div>
          <h3 className="mt-1.5 font-heading font-bold text-xl text-[#1A2941]">
            {vehicle.name}
          </h3>

          <dl className="mt-4 space-y-2 text-xs sm:text-sm border-y border-[#DCE3ED] py-3">
            <div className="flex justify-between gap-3">
              <dt className="text-[#647184] font-tech">Vehicle Type</dt>
              <dd className="font-semibold text-[#1A2941] text-right">{vehicle.vehicleType}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-[#647184] font-tech">Transmission Concept</dt>
              <dd className="font-semibold text-[#1A2941] text-right">
                {vehicle.transmissionConcept}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-[#647184] font-tech">Intended Programme</dt>
              <dd className="font-semibold text-[#2246A3] text-right">
                {vehicle.intendedProgramme}
              </dd>
            </div>
          </dl>

          <ul className="mt-4 space-y-2">
            {vehicle.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#202B3A]">
                <CheckCircle2
                  className="w-4 h-4 text-[#28956E] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

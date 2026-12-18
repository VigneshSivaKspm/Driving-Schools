import { Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import VehicleCard from '../components/VehicleCard';
import { TRAINING_VEHICLES } from '../data/vehicles';
import { BRAND_CONFIG } from '../config/brand';

export default function TrainingVehicles() {
  return (
    <section id="training-vehicles" className="leo-section bg-[#EAF0FB]/55 border-y border-[#DCE3ED]">
      <div className="leo-container space-y-12">
        <SectionHeading
          eyebrow="Training Vehicle Showcase"
          title="Practice in a Professional Learning Environment."
          description="Explore three illustrative passenger vehicle concepts representing manual beginner training, automatic familiarity and refresher orientation."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TRAINING_VEHICLES.map((vehicle, idx) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              aosDelay={idx * 90}
            />
          ))}
        </div>

        <div className="flex items-start gap-3 rounded-xl bg-white border border-[#DCE3ED] px-5 py-4 text-sm text-[#647184]">
          <Info className="w-5 h-5 text-[#2246A3] shrink-0 mt-0.5" aria-hidden="true" />
          <p>{BRAND_CONFIG.notices.vehiclesDisclaimer}</p>
        </div>
      </div>
    </section>
  );
}

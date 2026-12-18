import { useState } from 'react';
import { Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import RoadSignCard from '../components/RoadSignCard';
import RoadSignQuiz from '../components/RoadSignQuiz';
import { ROAD_SIGN_CATEGORIES } from '../data/roadSigns';

export default function RoadSigns() {
  const [activeTab, setActiveTab] = useState(ROAD_SIGN_CATEGORIES[0].id);

  const currentCategory = ROAD_SIGN_CATEGORIES.find((c) => c.id === activeTab);

  return (
    <section id="road-signs" className="leo-section bg-[#EAF0FB]/60 border-y border-[#DCE3ED]">
      <div className="leo-container space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Understanding Road Signs"
            title="Recognise the Signs. Respect the Road."
            description="Standardised regulatory, warning and informatory road signs communicate essential rules and early alerts to every road user."
          />

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Road sign educational categories"
          >
            {ROAD_SIGN_CATEGORIES.map((cat) => {
              const active = cat.id === activeTab;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(cat.id)}
                  className={`px-4 py-2.5 rounded-xl font-heading font-semibold text-sm transition-all cursor-pointer ${
                    active
                      ? 'bg-[#2246A3] text-white shadow-sm'
                      : 'bg-white border border-[#DCE3ED] text-[#1A2941] hover:border-[#2246A3]'
                  }`}
                >
                  {cat.category}
                </button>
              );
            })}
          </div>
        </div>

        {currentCategory && (
          <div className="space-y-6" role="tabpanel">
            <p className="text-sm sm:text-base text-[#202B3A] bg-white rounded-xl border border-[#DCE3ED] px-5 py-3.5">
              <strong className="font-heading text-[#1A2941]">
                {currentCategory.category}:
              </strong>{' '}
              {currentCategory.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {currentCategory.signs.map((sign) => (
                <RoadSignCard key={sign.id} sign={sign} />
              ))}
            </div>
          </div>
        )}

        <div className="flex items-start gap-3 rounded-xl bg-white border border-[#DCE3ED] px-5 py-4 text-sm text-[#647184]">
          <Info className="w-5 h-5 text-[#2246A3] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            Official road-sign appearance, dimensions and legal requirements must always follow current applicable traffic regulations and transport authority publications.
          </p>
        </div>

        <RoadSignQuiz />
      </div>
    </section>
  );
}

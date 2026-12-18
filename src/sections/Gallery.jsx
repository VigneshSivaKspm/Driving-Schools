import { useState } from 'react';
import { Expand, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import GalleryLightbox from '../components/GalleryLightbox';
import { BRAND_CONFIG } from '../config/brand';

const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    image: '/images/beginner-controls.webp',
    caption: 'Adult beginner reviewing vehicle controls',
    alt: 'Adult beginner seated in a stationary car reviewing steering and dashboard controls',
  },
  {
    id: 'gal-2',
    image: '/images/hero-instruction.webp',
    caption: 'Instructor and learner preparing beside a stationary car',
    alt: 'Instructor with clipboard and learner beside a training vehicle on a calm track',
  },
  {
    id: 'gal-3',
    image: '/images/about-instruction.webp',
    caption: 'Woman learner seated comfortably in right-hand-drive cabin',
    alt: 'Adult woman learner wearing a seatbelt in a right-hand-drive vehicle',
  },
  {
    id: 'gal-4',
    image: '/images/manual-interior.webp',
    caption: 'Modern manual training vehicle interior',
    alt: 'Close view of a manual transmission gear stick and center console',
  },
  {
    id: 'gal-5',
    image: '/images/automatic-interior.webp',
    caption: 'Automatic vehicle interior',
    alt: 'Close view of an automatic transmission P-R-N-D gear selector',
  },
  {
    id: 'gal-6',
    image: '/images/parking-practice.webp',
    caption: 'Controlled parking practice environment',
    alt: 'Structured open parking bay environment with clear lane lines',
  },
  {
    id: 'gal-7',
    image: '/images/instructor-signs.webp',
    caption: 'Traffic signal and pedestrian crossing awareness',
    alt: 'Urban pedestrian signal illustrating road-sign and crosswalk awareness',
  },
  {
    id: 'gal-8',
    image: '/images/learner-diagram.webp',
    caption: 'Right-hand-drive cabin orientation perspective',
    alt: 'Clean modern right-hand-drive passenger car interior dashboard view',
  },
  {
    id: 'gal-9',
    image: '/images/academy-reception.webp',
    caption: 'Driving school reception and briefing lounge',
    alt: 'Bright welcoming driving academy reception interior',
  },
  {
    id: 'gal-10',
    image: '/images/instructor-arun.webp',
    caption: 'Demonstration instructor profile portrait',
    alt: 'Friendly fictional demonstration portrait of a driving instructor',
  },
  {
    id: 'gal-11',
    image: '/images/hero-exterior.webp',
    caption: 'Training vehicle exterior',
    alt: 'Modern compact hatchback training car parked safely in daylight',
  },
  {
    id: 'gal-12',
    image: '/images/city-driving.webp',
    caption: 'Responsible road-awareness learning scene',
    alt: 'Pedestrian crossing signal highlighting calm urban road sharing',
  },
];

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section id="gallery" className="leo-section bg-[#FAFBFD]">
      <div className="leo-container space-y-10">
        <SectionHeading
          eyebrow="Driving Lesson Experience Gallery"
          title="A Look Inside the Learning Journey."
          description="Select any illustrative scene below to open the accessible gallery preview."
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              data-aos="zoom-in"
              data-aos-delay={(idx % 4) * 60}
              className="group relative text-left rounded-2xl overflow-hidden border border-[#DCE3ED] bg-white shadow-sm hover:shadow-md transition-all cursor-pointer focus-visible:outline-none"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#EAF0FB] relative">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  width="800"
                  height="600"
                  className="w-full h-full object-cover object-top leo-img-zoom"
                />
                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#142033]/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
              <div className="p-4">
                <p className="font-heading font-semibold text-sm text-[#1A2941] leading-snug">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>

        <div className="flex items-start gap-3 max-w-3xl mx-auto rounded-xl bg-white border border-[#DCE3ED] px-5 py-4 text-sm text-[#647184]">
          <Info className="w-5 h-5 text-[#2246A3] shrink-0 mt-0.5" aria-hidden="true" />
          <p>{BRAND_CONFIG.notices.galleryDisclaimer}</p>
        </div>

        <GalleryLightbox
          items={GALLERY_ITEMS}
          activeIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
          onNavigate={(nextIdx) => setActiveIndex(nextIdx)}
        />
      </div>
    </section>
  );
}

export default function InstructorCard({ instructor, aosDelay = 0 }) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={aosDelay}
      className="group bg-white rounded-2xl border border-[#DCE3ED] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[#EAF0FB]">
        <img
          src={instructor.image}
          alt={instructor.imageAlt}
          loading="lazy"
          width="640"
          height="800"
          className="w-full h-full object-cover object-top leo-img-zoom"
        />
        <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-[#142033]/85 text-white font-tech text-[11px]">
          Demo Profile
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-heading font-bold text-lg text-[#1A2941]">{instructor.name}</h3>
        <p className="mt-1 font-tech text-xs font-semibold text-[#2246A3]">
          {instructor.role}
        </p>
        <p className="mt-3 text-sm text-[#647184] leading-relaxed">
          {instructor.focus}
        </p>
      </div>
    </article>
  );
}

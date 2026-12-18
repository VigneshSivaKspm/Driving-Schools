import { useMemo, useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import CourseCard from '../components/CourseCard';
import { COURSES, COURSE_CATEGORIES } from '../data/courses';

export default function Courses() {
  const [activeCategory, setActiveCategory] = useState('All Courses');

  const filteredCourses = useMemo(() => {
    if (activeCategory === 'All Courses') return COURSES;
    return COURSES.filter((course) => course.category === activeCategory);
  }, [activeCategory]);

  const featuredCourses = filteredCourses.filter((c) => c.featured);
  const additionalCourses = filteredCourses.filter((c) => !c.featured);

  return (
    <section id="courses" className="leo-section bg-[#FAFBFD]">
      <div className="leo-container space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Complete Driving Course Collection"
            title="Find the Right Course for Your Driving Journey."
            description="Whether you are learning for the first time or returning to driving after a break, explore training concepts suited to your experience and personal learning goals."
          />

          {/* Static Category Filter */}
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter illustrative driving courses by category"
          >
            {COURSE_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={active}
                  className={`px-4 py-2 rounded-full font-tech text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#2246A3] text-white shadow-sm'
                      : 'bg-white border border-[#DCE3ED] text-[#202B3A] hover:border-[#2246A3]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Course Compositions */}
        {featuredCourses.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.map((course, idx) => (
              <CourseCard
                key={course.id}
                course={course}
                variant="featured"
                aosDelay={idx * 80}
              />
            ))}
          </div>
        )}

        {/* Compact Spacious Programme Listings */}
        {additionalCourses.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {additionalCourses.map((course, idx) => (
              <CourseCard
                key={course.id}
                course={course}
                variant="compact"
                aosDelay={(idx % 4) * 70}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

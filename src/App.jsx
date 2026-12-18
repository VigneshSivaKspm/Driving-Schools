import { useEffect } from 'react';
import AOS from 'aos';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import TrainingExperience from './sections/TrainingExperience';
import Courses from './sections/Courses';
import TrainingPackages from './sections/TrainingPackages';
import FindYourCourse from './sections/FindYourCourse';
import LearningJourney from './sections/LearningJourney';
import TransmissionComparison from './sections/TransmissionComparison';
import TrainingVehicles from './sections/TrainingVehicles';
import RoadSafety from './sections/RoadSafety';
import RoadSigns from './sections/RoadSigns';
import BeginnerExperience from './sections/BeginnerExperience';
import About from './sections/About';
import Instructors from './sections/Instructors';
import Schedules from './sections/Schedules';
import LicenceInformation from './sections/LicenceInformation';
import WhyChooseUs from './sections/WhyChooseUs';
import Gallery from './sections/Gallery';
import BrandStats from './sections/BrandStats';
import Testimonials from './sections/Testimonials';
import FAQ from './sections/FAQ';
import CTA from './sections/CTA';
import Contact from './sections/Contact';

export default function App() {
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    AOS.init({
      duration: 750,
      offset: 80,
      easing: 'ease-out-cubic',
      once: true,
      disable: prefersReducedMotion,
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFD] text-[#202B3A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#2246A3] focus:text-white focus:font-semibold"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <Hero />
        <TrainingExperience />
        <Courses />
        <TrainingPackages />
        <FindYourCourse />
        <LearningJourney />
        <TransmissionComparison />
        <TrainingVehicles />
        <RoadSafety />
        <RoadSigns />
        <BeginnerExperience />
        <About />
        <Instructors />
        <Schedules />
        <LicenceInformation />
        <WhyChooseUs />
        <Gallery />
        <BrandStats />
        <Testimonials />
        <FAQ />
        <CTA />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

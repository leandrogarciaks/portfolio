import { Footer } from "./components/footer/Footer";
import { Navbar } from "./components/navbar/Navbar";
import { AboutMeSections } from "./sections/about-me/AboutMeSections";
import { CareerJourneySection } from "./sections/career-journey/CareerJourneySection";
import { HeroSections } from "./sections/hero/HeroSections";
import { ProjectsSection } from "./sections/projects/ProjectsSection";

export const App = () => {
  return (
    <>
      <Navbar />
      <main>
        <HeroSections />
        <ProjectsSection />
        <AboutMeSections />
        <CareerJourneySection />
        <Footer />
      </main>
    </>
  );
};

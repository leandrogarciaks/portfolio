import { Footer } from "./components/footer/Footer";
import { Navbar } from "./components/navbar/Navbar";
import { useSectionNavigation } from "./hooks/useSectionNavigation";
import { AboutMeSections } from "./sections/about-me/AboutMeSections";
import { CareerJourneySection } from "./sections/career-journey/CareerJourneySection";
import { HeroSections } from "./sections/hero/HeroSections";
import { ProjectsSection } from "./sections/projects/ProjectsSection";

export const App = () => {
  useSectionNavigation();

  return (
    <>
      <Navbar />
      <main>
        <HeroSections />
        <ProjectsSection />
        <AboutMeSections />
        <CareerJourneySection />
      </main>
      <Footer />
    </>
  );
};

import { Footer } from "./components/footer/Footer";
import { Navbar } from "./components/navbar/Navbar";
import { skillCategories, skills } from "./data/skills";
import { AboutMeSections } from "./sections/about-me/AboutMeSections";
import { CareerJourneySection } from "./sections/career-journey/CareerJourneySection";
import { CertificationsSection } from "./sections/certifications/CertificationsSection";
import { HeroSections } from "./sections/hero/HeroSections";
import { ProjectsSection } from "./sections/projects/ProjectsSection";
/* import { SkillsSections } from "./sections/skills/SkillsSections"; */

export const App = () => {
  return (
    <>
      <Navbar />
      <main>
        <HeroSections />
        {/* <SkillsSections skills={skills.filter((skill) => skill.featured)} /> */}
        <ProjectsSection />
        <AboutMeSections skills={skills} skillCategories={skillCategories} />
        <CareerJourneySection />
        <CertificationsSection />
        <Footer />
      </main>
    </>
  );
};

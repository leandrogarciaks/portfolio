import { Navbar } from "./components/navbar/Navbar";
import { skills } from "./data/skills";
import { HeroSections } from "./sections/hero/HeroSections";
import { SkillsSections } from "./sections/skills/SkillsSections";

export const App = () => {
  return (
    <>
      <Navbar />
      <main>
        <HeroSections />
        <SkillsSections skills={skills} />
      </main>
    </>
  );
};

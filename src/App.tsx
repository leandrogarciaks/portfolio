import { Navbar } from "./components/navbar/Navbar";
import { HeroSections } from "./sections/hero/HeroSections";

export const App = () => {
  return (
    <>
      <Navbar />
      <main>
        <HeroSections />
      </main>
    </>
  );
};

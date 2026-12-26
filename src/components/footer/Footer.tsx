import type { SectionId } from "../../data/navigation";
import { DigitalBackground } from "../ui/DigitalBackground";
import { BackToTopButton } from "./BackToTopButton";
import { ContactForm } from "./ContactForm";
import { ContactInfo } from "./ContactInfo";
import { Copyright } from "./Copyright";

export const Footer = () => {
  const sectionId: SectionId = "contacto";

  return (
    <footer
      id={sectionId}
      tabIndex={-1}
      className="relative isolate scroll-mt-20 overflow-hidden bg-charcoal text-dark-text focus:outline-none"
    >
      <DigitalBackground />
      <div className="app-container relative grid grid-cols-1 gap-10 py-12 lg:grid-cols-2 lg:gap-14 lg:py-16">
        <ContactInfo />
        <ContactForm />
      </div>
      <Copyright />
      <BackToTopButton />
    </footer>
  );
};

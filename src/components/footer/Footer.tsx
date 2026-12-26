import { BackToTopButton } from "./BackToTopButton";
import { ContactForm } from "./ContactForm";
import { ContactInfo } from "./ContactInfo";
import { Copyright } from "./Copyright";

export const Footer = () => {
  return (
    <footer
      id="contacto"
      className="scroll-mt-20 bg-charcoal text-dark-text"
    >
      <div className="app-container grid grid-cols-1 gap-10 py-12 lg:grid-cols-2 lg:gap-14 lg:py-16">
        <ContactInfo />
        <ContactForm />
      </div>
      <Copyright />
      <BackToTopButton />
    </footer>
  );
};

import { ContactForm } from "./ContactForm";
import { ContactInfo } from "./ContactInfo";
import { Copyright } from "./Copyright";

export const Footer = () => {
  return (
    <>
      <div id="contacto" className="bg-charcoal text-dark-text scroll-mt-20">
        <div className="app-container">
          <div className="flex">
            <ContactInfo />
            <ContactForm />
          </div>
          <Copyright />
        </div>
      </div>
    </>
  );
};

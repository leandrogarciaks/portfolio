import { LabelSection } from "../sections/LabelSection";
import { SocialLinks } from "../ui/SocialLinks";
import { ContactForm } from "./ContactForm";
import { Copyright } from "./Copyright";

export const Footer = () => {
  return (
    <>
      <div id="contacto" className="bg-charcoal text-dark-text scroll-mt-20">
        <div className="app-container">
          <LabelSection
            numberSection={"05"}
            labelSection={"CONTACTO"}
            labelColor={"text-lime"}
            title={<>¿Hablamos?</>}
            labelSectionColor={"text-muted-dark"}
          />
          <div className="flex">
            <div className="text-copy">
              <p>
                Estoy abierto a nuevas oportunidades y propuestas laborales. Si
                te interesa mi perfil o querés conocer un poco más sobre mi
                trabajo, podés escribirme.
              </p>
            </div>
            <ContactForm />
          </div>
          <SocialLinks />
          <Copyright />
        </div>
      </div>
    </>
  );
};

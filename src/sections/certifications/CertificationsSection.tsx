import { LabelSection } from "../../components/sections/LabelSection";
import { certifications } from "../../data/certification";
import { CertificationsItem } from "./CertificationsItem";

export const CertificationsSection = () => {
  return (
    <section>
      <div className="app-container">
        <LabelSection
          numberSection={"04"}
          labelSection={"CERTIFICADOS Y CURSOS"}
          labelColor={"text-primary-text"}
          title={"Formación y desarrollo profesional."}
          labelSectionColor={"text-secondary-text"}
          subtitle={
            "Cursos y certificados que complementan mi experiencia profesional."
          }
        />

        <div className="certification-content grid w-full grid-cols-1 gap-[10px] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {certifications.map((certification) => (
            <CertificationsItem
              key={certification.id}
              certification={certification}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

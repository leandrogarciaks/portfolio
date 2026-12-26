import { LabelSection } from "../../components/sections/LabelSection";
import { ButtonSecondary } from "../../components/ui/ButtonSecondary";
import { cvDownload } from "../../data/contact";
import type { SectionId } from "../../data/navigation";
import { experiencesList } from "../../data/experiences";
import { CertificationsColumn } from "../certifications/CertificationsColumn";
import { WorkExperienceItem } from "./WorkExperienceItem";

export const CareerJourneySection = () => {
  const sectionId: SectionId = "experiencia";

  return (
    <section
      id={sectionId}
      tabIndex={-1}
      className="scroll-mt-20 py-10 focus:outline-none"
    >
      <div className="app-container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="min-w-0">
            <LabelSection
              numberSection={"03"}
              labelSection={"EL CAMINO RECORRIDO"}
              labelColor={"text-primary-text"}
              title={"Experiencia."}
              labelSectionColor={"text-secondary-text"}
            />

            <ol className="before:bg-border relative mt-8 flex flex-col gap-10 before:absolute before:top-1 before:bottom-0 before:left-[5px] before:w-px before:-translate-x-1/2">
              {experiencesList
                .filter((experience) => experience.category === "development")
                .map((experience) => (
                  <li key={experience.id} className="relative pl-8">
                    <WorkExperienceItem experience={experience} />
                  </li>
                ))}
            </ol>
          </div>

          <CertificationsColumn />
        </div>

        <div className="mt-8 flex justify-end">
          <ButtonSecondary
            textBoton={"Descargar CV"}
            href={cvDownload.href}
            download={cvDownload.downloadName}
            theme="light"
          />
        </div>
      </div>
    </section>
  );
};

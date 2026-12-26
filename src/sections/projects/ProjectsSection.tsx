import { LabelSection } from "../../components/sections/LabelSection";
import { ProjectGrid } from "../../components/sections/proyect/ProjectGrid";
import { ActionButton } from "../../components/ui/ActionButton";
import type { SectionId } from "../../data/navigation";

export const ProjectsSection = () => {
  const sectionId: SectionId = "proyectos";

  return (
    <section
      id={sectionId}
      tabIndex={-1}
      className="border-border/50 scroll-mt-20 border-b py-10 focus:outline-none"
    >
      <div className="app-container">
        <LabelSection
          numberSection={"01"}
          labelSection={"TRABAJOS SELECCIONADOS"}
          labelColor={"text-primary-text"}
          title={"Algunos de mis trabajos"}
          labelSectionColor={"text-secondary-text"}
          subtitle={
            "Una selección de proyectos y experiencias de mi recorrido como desarrollador."
          }
          action={
            <ActionButton
              label="Explorar proyectos"
              href="#"
              icon="arrow-up-right"
              variant="ghost"
            />
          }
        />

        <ProjectGrid />
      </div>
    </section>
  );
};

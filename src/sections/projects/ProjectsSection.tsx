import { LabelSection } from "../../components/sections/LabelSection";
import { ProjectGrid } from "../../components/sections/proyect/ProjectGrid";

export const ProjectsSection = () => {
  return (
    <>
      <section
        id="proyectos"
        className="proyects border-border/50 scroll-mt-20 border border-b px-5 py-10"
      >
        <LabelSection
          numberSection={"01"}
          labelSection={"TRABAJOS SELECCIONADOS"}
          labelColor={"text-primary-text"}
          title={"Algunos de mis trabajos"}
          titleColor={"text-muted-dark"}
          subtitle={
            "Una selección de proyectos y experiencias de mi recorrido como desarrollador."
          }
        />

        <ProjectGrid />
      </section>
    </>
  );
};

import { useState } from "react";
import { LabelSection } from "../../components/sections/LabelSection";
import { skillCategories } from "../../data/skills";
import { FilterButtons } from "../../components/ui/FilterButtons";
import type { skill, SkillCategoryId } from "../../data/skills";

interface AboutMeSectionsProsps {
  skillCategories: typeof skillCategories;
  skills: skill[];
}

export const AboutMeSections = ({
  skillCategories,
  skills,
}: AboutMeSectionsProsps) => {
  const [activeFilter, setActiveFilter] =
    useState<SkillCategoryId>("interfaces");

  const filteredSkills =
    activeFilter === "all"
      ? skills.filter((skill) => !skill.featured)
      : skills.filter(
          (skill) => !skill.featured && skill.category === activeFilter,
        );

  return (
    <>
      <section
        id="sobre-mi"
        className="proyects border-border/50 scroll-mt-20 border border-b px-5 py-10"
      >
        <LabelSection
          numberSection={"02"}
          labelSection={"UN POCO SOBRE MI"}
          labelColor={"text-primary-text"}
          title={"Desarrollo, aprendizaje y evolución"}
          titleColor={"text-muted-dark"}
        />
        <div className="flex justify-between gap-5 p-3.75">
          <div className="information w-1/2">
            <p className="sm:w-3/4">
              Soy Leandro, <strong>desarrollador Frontend</strong> de Lanús,
              Buenos Aires, con más de{" "}
              <strong>
                7 años de experiencia en desarrollo web y e-commerce
              </strong>
              . A lo largo de mi trayectoria trabajé en el desarrollo y
              mantenimiento de sitios web, participando en la creación de
              interfaces y funcionalidades junto a equipos de diseño y
              desarrollo
            </p>
            <br />
            <p className="sm:w-3/4">
              Me interesa seguir creciendo profesionalmente, especialmente en el
              ecosistema <strong>React</strong>, explorar nuevas tecnologías y
              participar en proyectos donde pueda aportar mi experiencia y
              continuar aprendiendo.
            </p>
            <div className="border-border/50 mt-4 border-t border-b py-2.5">
              <p>
                <strong>Licenciatura en Sistemas Informáticos</strong>
              </p>
              <span>Universidad Nacional de Lanús · En curso desde 2025</span>
            </div>
          </div>
          <div className="tecnologies w-1/2">
            <h3>TECNOLOGÍAS PRINCIPALES</h3>
            <div className="mt-2.5 grid grid-cols-3 gap-2.5">
              {skills.map(
                (skill) =>
                  skill.featured && (
                    <div
                      key={skill.id}
                      className="skill border-border/50 flex items-center gap-2 border-b px-2.5 py-2"
                    >
                      <img src={skill.image} alt={skill.name} />
                      <p>{skill.name}</p>
                    </div>
                  ),
              )}
            </div>
            <h3>
              Otras tecnologías y herramientas con las que he trabajado durante
              mi trayectoria laboral y academica.
            </h3>

            <FilterButtons
              filters={skillCategories.filter(
                (category) => category.id !== "all",
              )}
              activeFilter={activeFilter}
              onChange={setActiveFilter}
            />

            <div className="mt-2.5 grid grid-cols-6 gap-2.5">
              {filteredSkills.map((skill) => (
                <div key={skill.id} className="border-border/50 flex gap-3">
                  <img src={skill.image} alt={skill.name} />
                  <p>{skill.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

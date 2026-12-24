import { useState } from "react";
import { LabelSection } from "../../components/sections/LabelSection";
import { skillCategories, skills } from "../../data/skills";
import { ActionButton } from "../../components/ui/ActionButton";
import { FilterButtons } from "../../components/ui/FilterButtons";
import type { SkillCategoryId } from "../../data/skills";

type ActiveSkillCategory = Exclude<SkillCategoryId, "all">;

type FilterableSkillCategory = Extract<
  (typeof skillCategories)[number],
  { id: ActiveSkillCategory }
>;

const filterableSkillCategories = skillCategories.filter(
  (category): category is FilterableSkillCategory => category.id !== "all",
);

export const AboutMeSections = () => {
  const [activeFilter, setActiveFilter] =
    useState<ActiveSkillCategory>("interfaces");

  return (
    <>
      <section
        id="sobre-mi"
        className="border-border/50 scroll-mt-20 border-b py-10"
      >
        <div className="app-container">
          <LabelSection
            numberSection={"02"}
            labelSection={"UN POCO SOBRE MI"}
            labelColor={"text-primary-text"}
            title={"Desarrollo, aprendizaje y evolución"}
            labelSectionColor={"text-muted-dark"}
          />
          <div className="flex flex-col justify-between gap-8 md:flex-row md:gap-5">
            <div className="information w-full min-w-0 md:w-1/2">
              <div className="flex flex-col gap-4">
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
                <p className="sm:w-3/4">
                  Me interesa seguir creciendo profesionalmente, especialmente
                  en el ecosistema <strong>React</strong>, explorar nuevas
                  tecnologías y participar en proyectos donde pueda aportar mi
                  experiencia y continuar aprendiendo.
                </p>
              </div>
              <div className="border-border/50 mt-4 border-t border-b py-2.5">
                <p>
                  <strong>Licenciatura en Sistemas Informáticos</strong>
                </p>
                <span>Universidad Nacional de Lanús · En curso desde 2025</span>
              </div>
              <ActionButton
                label="Conocer mi perfil"
                href="#"
                icon="arrow-up-right"
                variant="ghost"
                classAddicional="mt-4"
              />
            </div>
            <div className="tecnologies w-full min-w-0 md:w-1/2">
              <h3 className="font-mono text-xs uppercase tracking-wide text-secondary-text">
                TECNOLOGÍAS PRINCIPALES
              </h3>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {skills.map(
                  (skill) =>
                    skill.featured && (
                      <div
                        key={skill.id}
                        className="skill border-border/50 flex min-w-0 items-center gap-2 border-b px-2.5 py-2"
                      >
                        <img
                          src={skill.image}
                          alt=""
                          aria-hidden="true"
                          className="size-5 shrink-0"
                        />
                        <p className="min-w-0 break-words">{skill.name}</p>
                      </div>
                    ),
                )}
              </div>
              <p className="text-secondary-text">
                Otras tecnologías y herramientas con las que he trabajado
                durante mi trayectoria laboral y academica.
              </p>

              <FilterButtons
                filters={filterableSkillCategories}
                activeFilter={activeFilter}
                onChange={setActiveFilter}
                ariaLabel="Filtrar tecnologías por categoría"
              />

              <div className="mt-2.5 grid">
                {filterableSkillCategories.map((category) => {
                  const isActive = activeFilter === category.id;

                  return (
                    <div
                      key={category.id}
                      aria-hidden={!isActive}
                      className={`col-start-1 row-start-1 grid content-start grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ${
                        isActive
                          ? "visible opacity-100"
                          : "invisible opacity-0 pointer-events-none"
                      }`}
                    >
                      {skills
                        .filter(
                          (skill) =>
                            !skill.featured &&
                            skill.category === category.id,
                        )
                        .map((skill) => (
                          <div
                            key={skill.id}
                            className="border-border/50 flex min-w-0 items-center gap-3"
                          >
                            <img
                              src={skill.image}
                              alt=""
                              aria-hidden="true"
                              className="size-5 shrink-0"
                            />
                            <p className="min-w-0 break-words">{skill.name}</p>
                          </div>
                        ))}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

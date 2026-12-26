import { useState } from "react";
import { filters, projects, type Filter } from "../../../data/projects";
import { ProjectList } from "./ProjectList";
import { FilterButtons } from "../../ui/FilterButtons";
import { ActionButton } from "../../ui/ActionButton";
import { skills } from "../../../data/skills";

export const ProjectGrid = () => {
  const [activeFilter, setActiveFilter] = useState<Filter>("Todos");
  const [visibleCount, setVisibleCount] = useState(3);

  const skillImages = Object.fromEntries(
    skills.map(({ name, image }) => [name, image]),
  );

  const filteredProjects =
    activeFilter === "Todos"
      ? projects
      : projects.filter((project) =>
          project.technologies.includes(activeFilter),
        );

  const hasMore = filteredProjects.length > visibleCount;
  const visibleProjects = filteredProjects.slice(0, visibleCount);

  const handleFilterChange = (filter: Filter) => {
    setActiveFilter(filter);
    setVisibleCount(3);
  };

  return (
    <>
      <FilterButtons
        filters={filters}
        activeFilter={activeFilter}
        onChange={handleFilterChange}
        images={skillImages}
        count={projects.length}
        countFilterId="Todos"
        ariaLabel="Filtrar proyectos por tecnología"
        iconClassName="size-4"
      />
      <ProjectList projects={visibleProjects} />
      {hasMore && (
        <div className="mt-5 flex justify-center">
          {visibleCount < 6 ? (
            <ActionButton
              label="Ver más proyectos"
              icon="chevron-down"
              variant="outline"
              onClick={() =>
                setVisibleCount((count) =>
                  Math.min(count + 3, 6, filteredProjects.length),
                )
              }
            />
          ) : (
            <ActionButton
              label="Ver más proyectos"
              href="#"
              icon="arrow-up-right"
              variant="outline"
            />
          )}
        </div>
      )}
    </>
  );
};

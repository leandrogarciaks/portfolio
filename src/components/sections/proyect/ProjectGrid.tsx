import { useState } from "react";
import { filters, projects, type Filter } from "../../../data/projects";
import { ProjectCard } from "./ProjectCard";
import { FilterButtons } from "../../ui/FilterButtons";
import { skills } from "../../../data/skills";

export const ProjectGrid = () => {
  const [activeFilter, setActiveFilter] = useState<Filter>("Todos");

  const skillImages = Object.fromEntries(
    skills.map(({ name, image }) => [name, image]),
  );

  const filteredProjects =
    activeFilter === "Todos"
      ? projects
      : projects.filter((project) =>
          project.technologies.includes(activeFilter),
        );

  return (
    <>
      <FilterButtons
        filters={filters}
        activeFilter={activeFilter}
        onChange={setActiveFilter}
        images={skillImages}
        count={projects.length}
      />
      <div className="project-grid grid grid-cols-1 gap-5 px-3.75 md:grid-cols-2 lg:grid-cols-3">
        <ProjectCard projects={filteredProjects} />
      </div>
    </>
  );
};

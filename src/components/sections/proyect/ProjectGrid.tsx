import { useState } from "react";
import { filters, projects, type Filter } from "../../../data/projects";
import { ProjectCard } from "./ProjectCard";
import { ProjectFilter } from "./ProjectFilter";

export const ProjectGrid = () => {
  const [activeFilter, setActiveFilter] = useState<Filter>("Todos");

  const filteredProjects =
    activeFilter === "Todos"
      ? projects
      : projects.filter((project) =>
          project.technologies.includes(activeFilter),
        );

  return (
    <>
      <ProjectFilter
        filters={filters}
        activeFilter={activeFilter}
        onChange={setActiveFilter}
      />
      <div className="project-grid grid grid-cols-1 gap-5 px-[15px] md:grid-cols-2 lg:grid-cols-3">
        <ProjectCard projects={filteredProjects} />
      </div>
    </>
  );
};

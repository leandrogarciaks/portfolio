import type { Filter } from "../../../data/projects";
import { skills } from "../../../data/skills";

interface ProjectFilter {
  filters: readonly Filter[];
  activeFilter: Filter;
  onChange: (Filter: Filter) => void;
}

export const ProjectFilter = ({
  filters,
  activeFilter,
  onChange,
}: ProjectFilter) => {
  return (
    <>
      <div className="proyect-filter flex flex-wrap gap-2 p-3.75">
        {filters.map((filter) => {
          const skill = skills.find((skill) => skill.name === filter);

          console.log(filter);

          return (
            <button
              key={filter}
              onClick={() => onChange(filter)}
              className={`${activeFilter === filter ? "border-lime/80 bg-lime/30 border" : ""} border-border hover:border-lime/80 flex cursor-pointer items-center gap-2 rounded-sm border p-3 transition-all duration-300 hover:border`}
            >
              {skill && (
                <img src={skill.image} alt={skill.name} className="size-5" />
              )}
              <p className="w-full">
                {filter === "Todos" && (
                  <span className="pr-2.5"> {filter.length}</span>
                )}
                {filter}
              </p>
            </button>
          );
        })}
      </div>
    </>
  );
};

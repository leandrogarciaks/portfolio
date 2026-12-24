import type { Project } from "../../../data/projects";
import { skills } from "../../../data/skills";

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <li>
      <article className="group/card project-card flex flex-col gap-5">
        <div className="project-image aspect-[16/10] overflow-hidden rounded-2xl border border-border">
          <img
            className="h-full w-full rounded-2xl object-cover object-top transition-transform duration-300 ease-out group-hover/card:scale-105"
            src={project.image}
            alt=""
          />
        </div>
        <div className="project-title-row flex items-start justify-between gap-3">
          <h3 className="min-w-0 text-2xl font-bold">{project.title}</h3>
          <div className="content-button flex shrink-0 gap-2">
            <button
              type="button"
              disabled
              aria-label={`Ver más info de ${project.title} (próximamente)`}
              className="group/link flex size-11 items-center justify-center disabled:cursor-not-allowed disabled:opacity-50"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-eye text-secondary-text group-hover/link:text-lime size-5 transition-all duration-300"
                aria-hidden="true"
              >
                <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
            </button>
            {project.urlGitHub.trim() !== "" && (
              <a
                href={project.urlGitHub}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ver repositorio de ${project.title} en GitHub`}
                className="group/link flex size-11 items-center justify-center"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-github text-secondary-text group-hover/link:text-lime size-5 transition-all duration-300"
                  aria-hidden="true"
                >
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                  <path d="M9 18c-4.51 2-5-2-7-2"></path>
                </svg>
              </a>
            )}
            {project.urlPageDemo.trim() !== "" && (
              <a
                href={project.urlPageDemo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ver demo de ${project.title}`}
                className="group/link flex size-11 items-center justify-center"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-external-link text-secondary-text group-hover/link:text-lime size-5 transition-all duration-300"
                  aria-hidden="true"
                >
                  <path d="M15 3h6v6"></path>
                  <path d="M10 14 21 3"></path>
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                </svg>
              </a>
            )}
          </div>
        </div>
        <div className="project-description">
          <p className="text-secondary-text text-base">{project.subtitle}</p>
        </div>
        <div className="project-tags flex flex-wrap gap-2.5">
          {project.technologies.map((technologie) => {
            const skill = skills.find((skill) => skill.name === technologie);

            return (
              <span
                key={skill?.id ?? technologie}
                className="border-border flex w-max items-center gap-1 rounded-sm border px-3 py-1 text-xs"
              >
                {skill && (
                  <img
                    src={skill.image}
                    alt=""
                    aria-hidden="true"
                    className="size-4"
                  />
                )}
                {skill?.name ?? technologie}
              </span>
            );
          })}
        </div>
      </article>
    </li>
  );
};

import { type Experience } from "../../data/experiences";

interface WorkExperienceItemProps {
  experience: Experience;
}

export const WorkExperienceItem = ({ experience }: WorkExperienceItemProps) => {
  const roleLabel =
    experience.employmentType === "Freelance"
      ? `${experience.role} (freelance)`
      : experience.role;

  return (
    <article>
      <span
        aria-hidden="true"
        className="bg-primary-text absolute top-1 left-0 size-2.5 rounded-full"
      />

      <p className="text-secondary-text font-mono text-xs">
        {experience.startDate} — {experience.endDate}
      </p>

      <h3 className="text-primary-text mt-3 text-xl font-semibold">
        {roleLabel}
      </h3>

      <p className="text-secondary-text mt-1 text-sm">{experience.company}</p>

      <ul className="text-primary-text mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
        {experience.description.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </article>
  );
};

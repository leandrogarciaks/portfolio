import { type Experience } from "../../data/experiences";

interface WorkExperienceItemProps {
  experience: Experience;
}

export const WorkExperienceItem = ({ experience }: WorkExperienceItemProps) => {
  return (
    <article className="work-experience-item">
      <div className="timeline-marker">
        <span className="dot active" />
        <span className="line" />
      </div>

      <div className="work-experience-content">
        <span className="date">
          {experience.startDate} - {experience.endDate}
        </span>

        <h3 className="title">{experience.role}</h3>

        <span className="company">{experience.company}</span>

        <ul className="text list-disc pl-5">
          {experience.description.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </article>
  );
};

import { LabelSection } from "../../components/sections/LabelSection";
import "./CareerJourneySection.css";
import { WorkExperienceItem } from "./WorkExperienceItem";
import { experiencesList } from "../../data/experiences";
import { cvDownload } from "../../data/contact";
import { ButtonSecondary } from "../../components/ui/ButtonSecondary";

export const CareerJourneySection = () => {
  return (
    <section id="experiencia" className="journey scroll-mt-20 md:flex">
      <div className="flex w-full flex-col justify-between px-5 py-10 md:w-1/2">
        <div className="information">
          <LabelSection
            numberSection={"03"}
            labelSection={"MI CAMINO RECORRIDO"}
            labelColor={"text-primary-text"}
            title={"Experiencia laboral."}
            titleColor={"text-muted-dark"}
          />
          <p>
            Cada equipo me dejó una herramienta nueva; cada proyecto, un
            problema real que resolver.
          </p>
          <ButtonSecondary
            textBoton={"Descargar CV"}
            href={cvDownload.href}
            download={cvDownload.downloadName}
            theme="light"
          />
        </div>
        <div className="additional hidden md:block">
          <p className="pb-2">
            <strong>Otras experiencia adicionales:</strong>
          </p>
          {experiencesList.map(
            (experience) =>
              experience.category === "additional" && (
                <p key={experience.id} className="pb-2 text-sm">
                  <strong>{experience.company}</strong> - {experience.role}
                  <br />
                  <span>
                    [ {experience.startDate} - {experience.endDate} ]
                  </span>
                </p>
              ),
          )}
        </div>
      </div>

      <div className="work-experience-list development bg-soft-background w-full md:w-1/2">
        {experiencesList.map(
          (experience) =>
            experience.category === "development" && (
              <WorkExperienceItem key={experience.id} experience={experience} />
            ),
        )}
      </div>
    </section>
  );
};

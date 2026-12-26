import { certifications } from "../../data/certification";
import { CertificationsItem } from "./CertificationsItem";

export const CertificationsSection = () => {
  return (
    <section>
      <div className="app-container">
        <h2 className="text-3xl">Formación continua.</h2>

        <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
          {certifications.map((certification) => (
            <CertificationsItem
              key={certification.id}
              certification={certification}
            />
          ))}
        </ul>
      </div>
    </section>
  );
};

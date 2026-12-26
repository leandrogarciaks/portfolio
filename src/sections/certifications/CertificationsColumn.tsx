import { certifications } from "../../data/certification";
import { CertificationsItem } from "./CertificationsItem";

export const CertificationsColumn = () => {
  return (
    <div className="min-w-0 lg:pt-9">
      <h2 className="pb-10 text-3xl">Formación continua.</h2>

      <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
        {certifications.map((certification) => (
          <CertificationsItem
            key={certification.id}
            certification={certification}
          />
        ))}
      </ul>
    </div>
  );
};

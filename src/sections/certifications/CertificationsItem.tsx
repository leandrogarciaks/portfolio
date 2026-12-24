import { ButtonSecondary } from "../../components/ui/ButtonSecondary";
import type { Certification } from "../../data/certification";

interface CertificationsItemProps {
  certification: Certification;
}

export const CertificationsItem = ({
  certification,
}: CertificationsItemProps) => {
  return (
    <>
      <div className="certification flex flex-col items-start gap-3 border-t border-[#ccc] py-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="information min-w-0">
          <p className="break-words">
            <strong>{certification.title}</strong>
          </p>
          <span className="color-muted-dark text-xs break-words">
            {certification.institution} · {certification.instructor}
          </span>
        </div>
        <div className="action w-full text-left sm:w-auto sm:text-right">
          <div className="date">{certification.year}</div>
          <ButtonSecondary
            textBoton="Ver certificado"
            href={certification.certificateUrl ?? undefined}
            external={certification.certificateUrl !== null}
            theme="light"
            classAddicional={"text-xs"}
          />
        </div>
      </div>
    </>
  );
};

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
      <div className="certification flex items-center justify-between border-t border-[#ccc] py-5">
        <div className="information">
          <p>
            <strong>{certification.title}</strong>
          </p>
          <span className="color-muted-dark text-xs">
            {certification.institution} · {certification.instructor}
          </span>
        </div>
        <div className="action text-right">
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

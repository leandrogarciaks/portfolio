import type { Certification } from "../../data/certification";

interface CertificationsItemProps {
  certification: Certification;
}

export const CertificationsItem = ({
  certification,
}: CertificationsItemProps) => {
  const metadata = [certification.institution, certification.instructor]
    .filter(Boolean)
    .join(" · ");

  return (
    <li className="border-border min-w-0 border-t py-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="min-w-0 font-semibold break-words">
          {certification.title}
        </h3>
        <span className="text-secondary-text shrink-0 text-xs">
          {certification.year}
        </span>
      </div>
      <p className="text-secondary-text mt-1 text-xs break-words">{metadata}</p>
    </li>
  );
};

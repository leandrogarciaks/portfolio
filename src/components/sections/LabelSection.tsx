import type { ReactNode } from "react";

interface LabelSectionProps {
  numberSection: string;
  labelSection: string;
  labelColor: string;
  title: ReactNode;
  titleColor: string;
  subtitle?: string;
}

export const LabelSection = ({
  numberSection,
  labelSection,
  labelColor,
  title,
  titleColor,
  subtitle,
}: LabelSectionProps) => {
  return (
    <>
      <div className="section-label flex flex-col gap-5">
        <p className={`${labelColor} text-xs`}>
          {numberSection} <span className="px-1.5">/</span>{" "}
          <span className={titleColor}>{labelSection}</span>
        </p>
        <h2 className="text-3xl">{title}</h2>
        <p className="text-base">{subtitle}</p>
      </div>
    </>
  );
};

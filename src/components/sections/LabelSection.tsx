import type { ReactNode } from "react";

interface LabelSectionProps {
  numberSection: string;
  labelSection: string;
  labelColor: string;
  title: ReactNode;
  labelSectionColor: string;
  subtitle?: string;
  action?: ReactNode;
}

export const LabelSection = ({
  numberSection,
  labelSection,
  labelColor,
  title,
  labelSectionColor,
  subtitle,
  action,
}: LabelSectionProps) => {
  return (
    <div className="section-label flex flex-col gap-5">
      <p className={`${labelColor} font-mono text-xs`}>
        {numberSection} <span className="px-1.5">/</span>{" "}
        <span className={labelSectionColor}>{labelSection}</span>
      </p>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-3xl">{title}</h2>
        {action}
      </div>
      {subtitle && <p className="text-base">{subtitle}</p>}
    </div>
  );
};

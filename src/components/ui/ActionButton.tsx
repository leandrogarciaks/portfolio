import {
  actionButtonBase,
  actionButtonDisabled,
  actionButtonVariants,
} from "./buttonStyles";

interface ActionButtonProps {
  label: string;
  href?: string;
  onClick?: () => void;
  icon?: "arrow-up-right" | "chevron-down";
  variant?: "ghost" | "outline";
  classAddicional?: string;
}

export const ActionButton = ({
  label,
  href,
  onClick,
  icon,
  variant = "ghost",
  classAddicional,
}: ActionButtonProps) => {
  const className = `group ${actionButtonBase} ${actionButtonVariants[variant]} cursor-pointer ${classAddicional ?? ""}`;

  const content = (
    <>
      <span>{label}</span>
      {icon === "arrow-up-right" && (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5 transition-transform duration-300 group-hover:rotate-45"
          aria-hidden="true"
        >
          <path d="M7 7h10v10"></path>
          <path d="M7 17 17 7"></path>
        </svg>
      )}
      {icon === "chevron-down" && (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5 transition-transform duration-300 group-hover:translate-y-1"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6"></path>
        </svg>
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={className}>
        {content}
      </a>
    );
  }

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={className}>
        {content}
      </button>
    );
  }

  return (
    <span
      aria-disabled="true"
      className={`${actionButtonBase} ${actionButtonDisabled} ${classAddicional ?? ""}`}
    >
      {content}
    </span>
  );
};

import {
  buttonBase,
  buttonSecondaryDisabled,
  buttonSecondaryThemes,
} from "./buttonStyles";
import type { ButtonSecondaryTheme } from "./buttonStyles";

interface ButtonSecondaryProps {
  textBoton: string;
  href?: string;
  download?: string;
  external?: boolean;
  theme: ButtonSecondaryTheme;
  classAddicional?: string;
}

export const ButtonSecondary = ({
  textBoton,
  href,
  download,
  external = false,
  theme,
  classAddicional,
}: ButtonSecondaryProps) => {
  const content = (
    <>
      {textBoton}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-arrow-right transition-all duration-300 group-hover:translate-y-1"
        aria-hidden="true"
      >
        <path d="M12 5v14"></path>
        <path d="m19 12-7 7-7-7"></path>
      </svg>
    </>
  );

  if (!href) {
    return (
      <span
        aria-disabled="true"
        className={`${buttonBase} ${buttonSecondaryDisabled} ${classAddicional ?? ""}`}
      >
        {content}
      </span>
    );
  }

  return (
    <a
      href={href}
      download={download}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`group ${buttonBase} ${buttonSecondaryThemes[theme]} cursor-pointer ${classAddicional ?? ""}`}
    >
      {content}
    </a>
  );
};

import type { MouseEventHandler } from "react";
import { buttonBase } from "./buttonStyles";

interface ButtonPrimaryProps {
  textBoton: string;
  href: string;
  classAddicional?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

export const ButtonPrimary = ({
  textBoton,
  href,
  classAddicional,
  onClick,
}: ButtonPrimaryProps) => {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`group ${buttonBase} bg-lime text-charcoal hover:bg-lime/80 cursor-pointer ${classAddicional ?? ""}`}
    >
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
        className="lucide lucide-arrow-up-right transition-all duration-300 group-hover:rotate-45"
        aria-hidden="true"
      >
        <path d="M7 7h10v10"></path>
        <path d="M7 17 17 7"></path>
      </svg>
    </a>
  );
};

import cvFile from "../../assets/file/cv-leandro-lucas-garcia-kristeff-secoff.pdf";

interface ButtonPrimaryProps {
  textBoton: string;
  colorText?: string;
}

export const ButtonSecondary = ({
  textBoton,
  colorText = "text-black",
}: ButtonPrimaryProps) => {
  return (
    <>
      <a
        href={cvFile}
        download="CV-Leandro-Garcia.pdf"
        className={`group border-border ${colorText} m-auto flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border px-10 py-3 text-base sm:m-0 sm:my-5 sm:max-w-62.5`}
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
          className="lucide lucide-arrow-right transition-all duration-300 group-hover:translate-y-1"
          aria-hidden="true"
          data-tsd-source="/src/components/portfolio/sections.tsx:19:214"
        >
          <path d="M12 5v14"></path>
          <path d="m19 12-7 7-7-7"></path>
        </svg>
      </a>
    </>
  );
};

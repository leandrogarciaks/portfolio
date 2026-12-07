interface ButtonPrimaryProps {
  textBoton: string;
}

export const ButtonSecondary = ({ textBoton }: ButtonPrimaryProps) => {
  return (
    <>
      <button className="group border-border m-auto flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border px-10 py-3 text-white sm:m-0 sm:my-5 sm:max-w-62.5">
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
          className="lucide lucide-arrow-right transition-all duration-300 group-hover:translate-x-1"
          aria-hidden="true"
          data-tsd-source="/src/components/portfolio/sections.tsx:18:217"
        >
          <path d="M5 12h14"></path>
          <path d="m12 5 7 7-7 7"></path>
        </svg>
      </button>
    </>
  );
};

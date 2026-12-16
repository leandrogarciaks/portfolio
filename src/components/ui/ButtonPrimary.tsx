interface ButtonPrimaryProps {
  textBoton: string;
}

export const ButtonPrimary = ({ textBoton }: ButtonPrimaryProps) => {
  return (
    <>
      <button className="group bg-lime hover:bg-lime/80 m-auto flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-10 py-3 text-base transition-all duration-300 sm:m-0 sm:my-5 sm:max-w-62.5">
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
          data-tsd-source="/src/components/portfolio/sections.tsx:18:111"
        >
          <path d="M7 7h10v10"></path>
          <path d="M7 17 17 7"></path>
        </svg>
      </button>
    </>
  );
};

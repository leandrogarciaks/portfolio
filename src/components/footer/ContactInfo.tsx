import { CONTACT_EMAIL, CONTACT_EMAIL_HREF } from "../../data/contact";
import { SocialLinks } from "../ui/SocialLinks";

export const ContactInfo = () => {
  return (
    <div className="flex min-w-0 flex-col gap-6">
      <div className="flex flex-col gap-5">
        <p className="font-mono text-xs">
          <span className="text-lime">05</span>{" "}
          <span className="text-muted-dark">/ CONTACTO</span>
        </p>
        <h2 className="font-mono text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
          <span className="text-dark-text">¿</span>
          <span className="text-lime">Hablamos</span>
          <span className="text-dark-text">?</span>
        </h2>
      </div>

      <p className="max-w-md text-base text-muted-dark">
        Estoy abierto a nuevas oportunidades y propuestas laborales. Si te
        interesa mi perfil o querés conocer un poco más sobre mi trabajo, podés
        escribirme.
      </p>

      <a
        href={CONTACT_EMAIL_HREF}
        className="inline-flex w-fit max-w-full items-center gap-2 font-mono text-sm text-dark-text transition-colors hover:text-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus sm:text-base"
      >
        <span className="break-all">{CONTACT_EMAIL}</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4 shrink-0"
          aria-hidden="true"
        >
          <path d="M7 7h10v10"></path>
          <path d="M7 17 17 7"></path>
        </svg>
      </a>

      <SocialLinks />
    </div>
  );
};

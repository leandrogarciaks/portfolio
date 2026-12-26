import { cvDownload } from "../../data/contact";
import { sectionPaths } from "../../data/navigation";
import type { SectionId } from "../../data/navigation";
import { handleSectionLinkClick } from "../../lib/sectionNavigation";
import { ButtonPrimary } from "../../components/ui/ButtonPrimary";
import { ButtonSecondary } from "../../components/ui/ButtonSecondary";
import { SocialLinks } from "../../components/ui/SocialLinks";
import { DigitalBackground } from "../../components/ui/DigitalBackground";

export const HeroSections = () => {
  const sectionId: SectionId = "inicio";

  return (
    <>
      <section
        id={sectionId}
        tabIndex={-1}
        className="hero relative isolate scroll-mt-20 overflow-hidden bg-charcoal focus:outline-none"
      >
        <DigitalBackground />
        <div className="app-container relative flex min-h-[calc(100dvh-5rem)] flex-col">
          <div className="grid flex-1 grid-cols-1 content-center gap-8 py-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div className="flex flex-col items-start gap-4">
              <div className="flex items-center gap-2">
                <span className="bg-lime h-2 w-2 shrink-0 animate-pulse rounded-full"></span>
                <span className="text-muted-dark font-mono text-xs">
                  Disponible para nuevos desafíos
                </span>
              </div>
              <p className="text-muted-dark font-mono text-base sm:text-lg">
                Hola, soy Leandro.
              </p>
              <h1
                aria-label="Frontend Developer_"
                className="text-dark-text font-mono text-4xl leading-[0.95] font-medium sm:text-6xl lg:text-7xl"
              >
                <span className="text-lime block">Frontend</span>{" "}
                <span className="block">
                  Developer<span className="text-lime">_</span>
                </span>
              </h1>
            </div>
            <div className="flex flex-col items-start gap-6">
              <p className="text-muted-dark font-sans text-base leading-relaxed sm:text-lg">
                Cuento con{" "}
                <strong className="text-dark-text">
                  más de varios años de experiencia
                </strong>{" "}
                en desarrollo y maquetación de sitios web y E-commerce. Me
                interesa la tecnología y el desarrollo web. Disfruto trabajar en
                la creación de interfaces funcionales y cuidadas, aportar
                soluciones y seguir incorporando conocimientos para mejorar en
                cada proyecto.
              </p>
              <div className="flex w-full flex-col gap-5 sm:flex-row">
                <ButtonPrimary
                  textBoton={"Ver proyectos"}
                  href={sectionPaths.proyectos}
                  onClick={(event) =>
                    handleSectionLinkClick(event, "proyectos")
                  }
                />
                <ButtonSecondary
                  textBoton={"Descargar CV"}
                  href={cvDownload.href}
                  download={cvDownload.downloadName}
                  theme="dark"
                />
              </div>
            </div>
          </div>
          <div className="border-border/10 flex flex-col gap-4 border-t py-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-1.5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-map-pin text-muted-dark size-4 shrink-0"
                aria-hidden="true"
              >
                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <p className="text-muted-dark font-mono text-xs">
                Buenos Aires, Argentina · UTC-3
              </p>
            </div>
            <SocialLinks />
          </div>
        </div>
      </section>
    </>
  );
};

import { FieldCanvas } from "../../components/FieldCanvas";
import { ButtonPrimary } from "../../components/ui/ButtonPrimary";
import { ButtonSecondary } from "../../components/ui/ButtonSecondary";
import { SocialLinks } from "../../components/ui/SocialLinks";

const heroBackgroundConfig = {
  pattern: "mesh" as const,
  opacity: 0.65,
  accent: "#bde85e",
  lensRadius: 160,
  density: 1.05,
  amplitude: 1,
  speed: 1,
  repel: 1,
  count: 1,
};

export const HeroSections = () => {
  return (
    <>
      <section
        id="hero"
        className="hero bg-charcoal flex min-h-[calc(100dvh-80px)] flex-col justify-between px-5"
      >
        {/* Fondo animado */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            maskImage:
              "linear-gradient(to bottom, black 0%, black 40%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, black 40%, transparent 100%)",
          }}
        >
          <FieldCanvas config={heroBackgroundConfig} />
        </div>

        <div className="relative z-10 flex min-h-[calc(100dvh-80px)] flex-col">
          <div className="status flex items-center gap-2 py-3.75">
            <span className="bg-lime h-2 w-2 shrink-0 animate-pulse rounded-full"></span>
            <span className="text-muted-dark font-mono">
              Disponible para nuevos desafíos
            </span>
          </div>
          <div className="title flex-1 py-3.75 pt-5">
            <h1 className="text-dark-text font-mono text-6xl font-medium">
              Hola, soy Leandro <span className="text-lime">.</span> <br />
              <span className="text-lime">Frontend</span> Developer{" "}
              <span className="text-lime"></span>
            </h1>
            <p className="subtitle text-muted-dark pt-8 pb-10 font-sans text-base md:w-1/2 md:text-2xl">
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
            <div className="button-cta flex flex-col gap-5 sm:flex-row">
              <ButtonPrimary textBoton={"Ver proyectos"} />
              <ButtonSecondary
                textBoton={"Descargar CV"}
                colorText="text-white"
              />
            </div>
          </div>
          <hr />
          <div className="hero-bottom border-border/10 border-t">
            <div className="flex items-center justify-between gap-4 py-3.75">
              <div className="flex items-center gap-1.5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-map-pin text-muted-dark size-4"
                  aria-hidden="true"
                  data-tsd-source="/src/components/portfolio/sections.tsx:19:76"
                >
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <p className="text-muted-dark text-xs">
                  Buenos Aires, Argentina UTC-3
                </p>
              </div>
              <div className="">
                <button className="text-muted-dark flex cursor-pointer items-center gap-1.5 text-xs">
                  Un poco de lo que hago
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-arrow-down text-muted-dark size-4"
                    aria-hidden="true"
                    data-tsd-source="/src/components/portfolio/sections.tsx:19:214"
                  >
                    <path d="M12 5v14"></path>
                    <path d="m19 12-7 7-7-7"></path>
                  </svg>
                </button>
              </div>
              <SocialLinks />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

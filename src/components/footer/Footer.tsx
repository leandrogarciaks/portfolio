import { LabelSection } from "../sections/LabelSection";
import { SocialLinks } from "../ui/SocialLinks";
import { Copyright } from "./Copyright";

export const Footer = () => {
  return (
    <>
      <div id="contacto" className="bg-charcoal text-dark-text scroll-mt-20">
        <div className="app-container">
          <LabelSection
            numberSection={"05"}
            labelSection={"NUEVAS OPORTUNIDADES"}
            labelColor={"text-lime"}
            title={
              <>
                ¿Hablamos sobre una{" "}
                <strong className="text-lime">oportunidad laboral</strong>?
              </>
            }
            labelSectionColor={"text-muted-dark"}
          />
          <div className="flex">
            <div className="text-copy">
              <p>
                Estoy abierto a nuevas oportunidades profesionales, proyectos en
                equipo y desafíos que me permitan seguir creciendo y aportando
                experiencia.
              </p>
            </div>
            <div className="form-content">
              <form className="space-y-6">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label
                      htmlFor="name"
                      className="block text-sm text-neutral-400"
                    >
                      Tu nombre
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="¿Cómo te llamás?"
                      required
                      className="w-full rounded-md border border-neutral-700 bg-transparent px-3 py-3 text-sm text-white transition-colors outline-none placeholder:text-neutral-500 focus:border-[#bde85e]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="email"
                      className="block text-sm text-neutral-400"
                    >
                      Tu email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="vos@ejemplo.com"
                      required
                      className="w-full rounded-md border border-neutral-700 bg-transparent px-3 py-3 text-sm text-white transition-colors outline-none placeholder:text-neutral-500 focus:border-[#bde85e]"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="block text-sm text-neutral-400"
                  >
                    Tu mensaje
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Contame un poco sobre tu propuesta..."
                    required
                    className="w-full resize-y rounded-md border border-neutral-700 bg-transparent px-3 py-3 text-sm text-white transition-colors outline-none placeholder:text-neutral-500 focus:border-[#bde85e]"
                  />
                </div>

                <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
                  <p className="text-xs text-neutral-500">
                    Se abrirá tu aplicación de correo.
                  </p>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-3 rounded-md bg-[#bde85e] px-7 py-3 text-sm font-semibold text-neutral-900 transition-colors hover:bg-[#cafa75]"
                  >
                    Preparar mensaje
                    <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
          <SocialLinks />
          <Copyright />
        </div>
      </div>
    </>
  );
};

import { useState } from "react";
import { toast } from "react-toastify";

const fieldClassName =
  "w-full rounded-md border border-muted-dark/30 bg-transparent px-3 py-3 text-sm text-dark-text transition-colors outline-none placeholder:text-muted-dark focus:border-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

export const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    formData.append("access_key", import.meta.env.VITE_WEB3FORMS_ACCESS_KEY);

    try {
      setIsSubmitting(true);

      const response = await fetch(import.meta.env.VITE_WEB3FORMS_ACCESS_URL, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Error en la respuesta del servidor.");

      const data = await response.json();
      console.log({ data });
      data.success
        ? toast.success(
            "¡Mensaje enviado correctamente! Gracias por contactarme. Te responderé a la brevedad.",
          )
        : toast.error(
            <>
              Si tenés algún inconveniente, podés escribirme a{" "}
              <a
                href="mailto:garcia.leandrolucas@gmail.com"
                className="underline"
              >
                garcia.leandrolucas@gmail.com
              </a>
            </>,
          );
    } catch (error) {
      toast.error(
        <>
          Si tenés algún inconveniente, podés escribirme a{" "}
          <a href="mailto:garcia.leandrolucas@gmail.com" className="underline">
            garcia.leandrolucas@gmail.com
          </a>
        </>,
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-w-0">
      <form className="space-y-6" onSubmit={onSubmit}>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="name" className="text-muted-dark block text-sm">
              Tu nombre
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="¿Cómo te llamás?"
              autoComplete="name"
              required
              className={fieldClassName}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="text-muted-dark block text-sm">
              Tu email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="vos@ejemplo.com"
              autoComplete="email"
              required
              className={fieldClassName}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="message" className="text-muted-dark block text-sm">
            Tu mensaje
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Contame un poco sobre tu propuesta..."
            required
            className={`${fieldClassName} resize-y`}
          />
        </div>

        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <p className="text-muted-dark text-xs">
            Se abrirá tu aplicación de correo.
          </p>

          <button
            type="submit"
            className="bg-lime text-charcoal hover:bg-pale-green focus-visible:outline-focus inline-flex items-center gap-3 rounded-md px-7 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Enviando..." : "Enviar mensaje"}
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      </form>
    </div>
  );
};

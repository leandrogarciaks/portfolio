import { useState } from "react";
import { toast } from "react-toastify";
import {
  CONTACT_FIELD_LIMITS,
  validateContactForm,
  type ContactField,
  type ContactFormValues,
  type ContactValidationErrors,
} from "../../lib/contactValidation";

const fieldClassName =
  "w-full rounded-md border border-muted-dark/30 bg-transparent px-3 py-3 text-sm text-dark-text transition-colors outline-none placeholder:text-muted-dark focus:border-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

const FIELD_ORDER: ContactField[] = ["name", "email", "message"];

const INITIAL_VALUES: ContactFormValues = {
  name: "",
  email: "",
  message: "",
};

export const ContactForm = () => {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const hasErrors = Object.keys(errors).length > 0;

  const handleChange = (field: ContactField, value: string) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);

    if (hasSubmitted) {
      setErrors(validateContactForm(nextValues).errors);
    }
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(values);
    setHasSubmitted(true);

    if (!validation.valid) {
      setErrors(validation.errors);
      const firstInvalidField = FIELD_ORDER.find(
        (field) => validation.errors[field],
      );

      if (firstInvalidField) {
        document.getElementById(firstInvalidField)?.focus();
      }

      return;
    }

    setErrors({});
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
      <form className="space-y-6" onSubmit={onSubmit} noValidate>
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
              maxLength={CONTACT_FIELD_LIMITS.name}
              value={values.name}
              onChange={(event) => handleChange("name", event.target.value)}
              aria-invalid={errors.name ? "true" : undefined}
              aria-describedby={errors.name ? "name-error" : undefined}
              className={fieldClassName}
            />
            {errors.name && (
              <p id="name-error" role="alert" className="text-error text-xs">
                {errors.name}
              </p>
            )}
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
              maxLength={CONTACT_FIELD_LIMITS.email}
              value={values.email}
              onChange={(event) => handleChange("email", event.target.value)}
              aria-invalid={errors.email ? "true" : undefined}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={fieldClassName}
            />
            {errors.email && (
              <p id="email-error" role="alert" className="text-error text-xs">
                {errors.email}
              </p>
            )}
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
            maxLength={CONTACT_FIELD_LIMITS.message}
            value={values.message}
            onChange={(event) => handleChange("message", event.target.value)}
            aria-invalid={errors.message ? "true" : undefined}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={`${fieldClassName} resize-y`}
          />
          {errors.message && (
            <p id="message-error" role="alert" className="text-error text-xs">
              {errors.message}
            </p>
          )}
        </div>

        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <p className="text-muted-dark text-xs">
            Se abrirá tu aplicación de correo.
          </p>

          <button
            type="submit"
            className="bg-lime text-charcoal hover:bg-pale-green focus-visible:outline-focus inline-flex items-center gap-3 rounded-md px-7 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={isSubmitting || hasErrors}
          >
            {isSubmitting ? "Enviando..." : "Enviar mensaje"}
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      </form>
    </div>
  );
};

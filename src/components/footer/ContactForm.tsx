const fieldClassName =
  "w-full rounded-md border border-muted-dark/30 bg-transparent px-3 py-3 text-sm text-dark-text transition-colors outline-none placeholder:text-muted-dark focus:border-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

export const ContactForm = () => {
  return (
    <div className="min-w-0">
      <form
        className="space-y-6"
        onSubmit={(event) => event.preventDefault()}
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="name" className="block text-sm text-muted-dark">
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
            <label htmlFor="email" className="block text-sm text-muted-dark">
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
          <label htmlFor="message" className="block text-sm text-muted-dark">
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
          <p className="text-xs text-muted-dark">
            Se abrirá tu aplicación de correo.
          </p>

          <button
            type="submit"
            className="inline-flex items-center gap-3 rounded-md bg-lime px-7 py-3 text-sm font-semibold text-charcoal transition-colors hover:bg-pale-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            Preparar mensaje
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      </form>
    </div>
  );
};

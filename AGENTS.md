# leandro-garcia-kristeff-secoff

React 19 + TypeScript + Vite portfolio site (single page, no test suite, single package).

## Developer commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start Vite dev server (HMR) |
| `npm run build` | Typecheck (`tsc -b`) then `vite build` → `dist/` |
| `npm run lint` | `eslint .` |
| `npm run preview` | Serve `dist/` locally |

Package manager: **npm** — lockfile is `package-lock.json`.

## Build quirks (agent-relevant)

- `npm run build` runs `tsc -b` first, so type errors fail the build. There is **no separate typecheck or test script**; no test runner is installed — don't look for one.
- Vite `base` is `/` by default (`vite.config.ts` does not override it). Builds output to `dist/`; `vercel.json` declares the SPA rewrite `/(.*)` → `/index.html` so clean routes work on direct load in Vercel.
- React Compiler is enabled via `babel-plugin-react-compiler` (`@rolldown/plugin-babel`) in `vite.config.ts` — README warns it affects dev/build performance.
- Tailwind CSS v4; theme tokens (`--color-charcoal`, `--color-lime`, ...) and fonts (JetBrains Mono, Work Sans) are declared in `src/index.css` (`@theme`, `@font-face`), not a `tailwind.config.js`. Prettier uses `prettier-plugin-tailwindcss` (class sorting).

## TypeScript

- Project references: `tsconfig.app.json` covers `src/`, `tsconfig.node.json` covers `vite.config.ts`; root `tsconfig.json` references both. `tsc -b` builds both.
- `verbatimModuleSyntax: true` → use `import type` for type-only imports. `noUnusedLocals` / `noUnusedParameters` are enabled.

## Lint

- ESLint flat config (`eslint.config.js`); `dist` is ignored. Rules: JS recommended + TypeScript recommended + react-hooks + react-refresh (vite). No type-aware rules enabled.

## Project layout

- `src/main.tsx` — entry; boots `<App />` in `StrictMode` into `#root`.
- `src/App.tsx` — shell: `Navbar` + `main` with Hero, Projects, AboutMe, CareerJourney sections.
- `src/data/` — static content: `skills.ts`, `projects.ts`, `experiences.ts`, `navigation.ts`.
- `src/lib/sectionNavigation.ts` — History API navigation: route resolution, scroll, focus and URL normalization.
- `src/lib/contactValidation.ts` — pure contact form validation: field limits, messages and `validateContactForm` (no React or DOM imports).
- `src/hooks/useSectionNavigation.ts` — initializes section navigation once on mount (via `App.tsx`).
- `src/components/` — `navbar/`, `sections/` (LabelSection, proyect), `ui/` (ButtonPrimary, ButtonSecondary, FilterButtons, SocialLinks), `footer/ContactForm.tsx`, `FieldCanvas.tsx`.
- `src/sections/` — section components (about-me, career-journey, hero, projects).
- `public/` — static assets served at root.

## Contact form and environment variables

- The contact form (`src/components/footer/ContactForm.tsx`) posts to Web3Forms using `VITE_WEB3FORMS_ACCESS_URL` and `VITE_WEB3FORMS_ACCESS_KEY`, and requires an hCaptcha token rendered with `VITE_HCAPTCHA_SITE_KEY`.
- `.env.example` declares only the variable names (plus the public Web3Forms endpoint). Never commit values for keys, sitekeys or tokens; configure them only in the local `.env` and in Vercel's environment variables.
- Obtain the hCaptcha sitekey from the official Web3Forms documentation or the owner's Web3Forms dashboard, and set `VITE_HCAPTCHA_SITE_KEY` in the local `.env` and in Vercel before deploying.
- Manual step required: enable hCaptcha in the Web3Forms dashboard so the API validates the `h-captcha-response` token.
- Accepted limitations: the Web3Forms `access_key` is public by design on the free plan; client-side validation can be bypassed by calling the Web3Forms API directly; the form accepts no attachments.

## Deploy

- Hosted on Vercel, which auto-detects Vite and publishes `dist/`.
- `vercel.json` only declares SPA rewrites (`/(.*)` → `/index.html`); no `build` or `outputDirectory` overrides.
- `dist/` is gitignored and never committed.
- Configure `VITE_WEB3FORMS_ACCESS_KEY`, `VITE_WEB3FORMS_ACCESS_URL` and `VITE_HCAPTCHA_SITE_KEY` in Vercel's environment variables before deploying.

## What does not exist here

No tests, monorepo, codegen, migrations, or dotenv package (Vite loads `VITE_*` variables from `.env` into `import.meta.env`). No pre-commit config.

## Flujo de auditorías, specs e implementación (obligatorio)

El trabajo sigue este orden estricto:

1. Se crea el markdown de auditoría en `specs/audits/`.
2. El usuario revisa la auditoría a mano.
3. Se crea la spec correspondiente en `specs/` partiendo de la auditoría, con estado inicial `Borrador`.
4. El usuario revisa la spec.
5. El usuario cambia el estado de la spec y recién entonces se implementan los cambios paso a paso según `## Plan de implementación`, ejecutando `/spec-impl`.

Reglas duras:

- **No modificar archivos de código sin aprobación explícita del usuario y sin invocar `/spec-impl`.**
- La aprobación se refleja únicamente en el estado de la spec: debe estar en `Aprobado`/`Approved` (o equivalente). Si está en `Borrador`, `En revisión` o equivalente, no se implementa.
- Crear o editar una spec (por ejemplo con `/spec`) nunca autoriza a tocar código, aunque el usuario diga «implementalo», «hacelo» o similar.
- Implementar solo lo que dice la spec, respetando su alcance y avanzando paso a paso según su plan de implementación.
- Si falta la aprobación o no se invocó `/spec-impl`, detenerse, explicar la condición faltante y pedir al usuario que revise/apruebe la spec o ejecute `/spec-impl`.

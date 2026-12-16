# leandro-garcia-kristeff-secoff

React 19 + TypeScript + Vite portfolio site (single page, no test suite, single package).

## Developer commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start Vite dev server (HMR) |
| `npm run build` | Typecheck (`tsc -b`) then `vite build` → `dist/` |
| `npm run lint` | `eslint .` |
| `npm run preview` | Serve `dist/` locally |

Package manager: **npm** — lockfile is `package-lock.json`; CI uses `npm ci`.

## Build quirks (agent-relevant)

- `npm run build` runs `tsc -b` first, so type errors fail the build. There is **no separate typecheck or test script**; no test runner is installed — don't look for one.
- Vite `base` is `/portfolio/` (`vite.config.ts`). Builds output to `dist/` and are intended to be served from that subpath (GitHub Pages).
- React Compiler is enabled via `babel-plugin-react-compiler` (`@rolldown/plugin-babel`) in `vite.config.ts` — README warns it affects dev/build performance.
- Tailwind CSS v4; theme tokens (`--color-charcoal`, `--color-lime`, ...) and fonts (JetBrains Mono, Work Sans) are declared in `src/index.css` (`@theme`, `@font-face`), not a `tailwind.config.js`. Prettier uses `prettier-plugin-tailwindcss` (class sorting).

## TypeScript

- Project references: `tsconfig.app.json` covers `src/`, `tsconfig.node.json` covers `vite.config.ts`; root `tsconfig.json` references both. `tsc -b` builds both.
- `verbatimModuleSyntax: true` → use `import type` for type-only imports. `noUnusedLocals` / `noUnusedParameters` are enabled.

## Lint

- ESLint flat config (`eslint.config.js`); `dist` is ignored. Rules: JS recommended + TypeScript recommended + react-hooks + react-refresh (vite). No type-aware rules enabled.

## Project layout

- `src/main.tsx` — entry; boots `<App />` in `StrictMode` into `#root`.
- `src/App.tsx` — shell: `Navbar` + `main` with Hero, Skills, Projects, AboutMe, CareerJourney sections.
- `src/data/` — static content: `skills.ts`, `projects.ts`, `experiences.ts`, `navigation.ts`.
- `src/components/` — `navbar/`, `sections/` (LabelSection, proyect), `ui/` (ButtonPrimary, ButtonSecondary, FilterButtons, SocialLinks), `FieldCanvas.tsx`.
- `src/sections/` — section components (about-me, career-journey, hero, projects, skills).
- `public/` — static assets served at root.

## Deploy

- `.github/workflows/deploy.yml`: push to `staging` → `npm ci` + `npm run build` (Node 22) → upload `dist/` to GitHub Pages.
- `dist/` is gitignored and never committed.

## What does not exist here

No tests, monorepo, codegen, migrations, or dotenv loading. No pre-commit config.

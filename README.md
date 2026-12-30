<h1 align="center">Leandro García Kristeff Secoff — Portfolio</h1>

<p align="center">
  Sitio personal de portfolio construido con React 19, TypeScript, Vite y Tailwind CSS v4.
</p>

<p align="center">
  <a href="https://react.dev"><img alt="React 19" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black"></a>
  <a href="https://www.typescriptlang.org"><img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white"></a>
  <a href="https://vite.dev"><img alt="Vite 8" src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white"></a>
  <a href="https://tailwindcss.com"><img alt="Tailwind CSS v4" src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white"></a>
  <a href="https://vercel.com"><img alt="Deploy en Vercel" src="https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white"></a>
</p>

---

## Índice

- [Stack](#stack)
- [Comandos](#comandos)
- [Variables de entorno](#variables-de-entorno)
- [Despliegue](#despliegue)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Desarrollo asistido por agentes (spec-driven)](#desarrollo-asistido-por-agentes-spec-driven)
- [Autor](#autor)

## Stack

| Tecnología            | Uso                                                         |
| --------------------- | ----------------------------------------------------------- |
| **React 19**          | Interfaz declarativa y composición por secciones            |
| **TypeScript**        | Tipado estricto (`verbatimModuleSyntax`, sin `any` implícito) |
| **Vite 8**            | Servidor de desarrollo con HMR y build de producción        |
| **Tailwind CSS v4**   | Estilos utilitarios con tokens de tema en `src/index.css`   |
| **Framer Motion**     | Animaciones (`motion`)                                      |
| **Embla Carousel**    | Carruseles de proyectos                                     |
| **hCaptcha**          | Protección antispam del formulario de contacto              |
| **React Compiler**    | Optimización automática vía `babel-plugin-react-compiler`   |

## Comandos

| Comando           | Propósito                                |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Inicia el servidor de desarrollo con HMR |
| `npm run build`   | Typecheck (`tsc -b`) y build a `dist/`   |
| `npm run lint`    | Ejecuta ESLint                           |
| `npm run preview` | Sirve el build de producción localmente  |

Gestor de paquetes: **npm** (`package-lock.json`).

## Variables de entorno

El formulario de contacto usa Web3Forms y hCaptcha. Crear un `.env` local a partir de `.env.example` y definir:

| Variable                      | Descripción                                                                 |
| ----------------------------- | --------------------------------------------------------------------------- |
| `VITE_WEB3FORMS_ACCESS_KEY`   | Access key pública de Web3Forms                                             |
| `VITE_WEB3FORMS_ACCESS_URL`   | URL del endpoint de envío de Web3Forms                                      |
| `VITE_HCAPTCHA_SITE_KEY`      | Sitekey de hCaptcha, obtenida desde la documentación oficial de Web3Forms o desde el panel del propietario |

> [!IMPORTANT]
> No versionar valores de claves, sitekeys ni tokens: `.env.example` solo declara los nombres de las variables (salvo la URL pública del endpoint).

### Configuración manual de hCaptcha

1. Activar hCaptcha en el panel de Web3Forms.
2. Obtener la sitekey desde la documentación oficial de Web3Forms o desde el panel del propietario.
3. Configurar `VITE_HCAPTCHA_SITE_KEY` en el `.env` local y en las variables de entorno de Vercel antes de desplegar.

### Limitaciones aceptadas

- La `access_key` de Web3Forms es pública por diseño en el plan gratuito.
- La validación del formulario es solo del lado cliente y puede evitarse llamando directamente al API de Web3Forms.
- El formulario no admite adjuntos de ningún tipo.
- Si falta la sitekey o el script de hCaptcha no carga, el formulario muestra el enlace `mailto:` de respaldo.

## Despliegue

El sitio se despliega en **Vercel**, que autodetecta el proyecto Vite y publica la carpeta `dist/`.

- `vercel.json` define el rewrite SPA `/(.*)` → `/index.html` para que las rutas limpias (`/sobre-mi`, `/proyectos`, `/experiencia`, `/contacto`) funcionen al cargar directo o recargar.
- La base de Vite es `/`.
- `dist/` está en `.gitignore` y no se commitea.
- Antes de desplegar, configurar las variables de entorno del formulario en Vercel (incluida `VITE_HCAPTCHA_SITE_KEY`).

## Estructura del proyecto

```text
src/
  main.tsx      # Punto de entrada: monta <App /> en #root
  App.tsx       # Shell: Navbar + secciones (hero, proyectos, about-me, career-journey)
  index.css     # Import de Tailwind, tokens @theme y fuentes (JetBrains Mono, Work Sans)
  data/         # Contenido estático: skills, proyectos, experiencias, navegación
  lib/          # Lógica pura: navegación por rutas limpias (sectionNavigation.ts) y validación del formulario (contactValidation.ts)
  hooks/        # Hooks de React (useSectionNavigation.ts)
  components/   # Componentes de UI reutilizables y componentes de sección
  sections/     # Secciones de página
public/         # Assets estáticos
specs/          # Auditorías (specs/audits/) y especificaciones numeradas
.opencode/      # Skills del agente: frontend-audit, spec y spec-impl
```

Notas de implementación:

- `verbatimModuleSyntax` está activado: usar `import type` para importaciones solo de tipo.
- No hay `tailwind.config.js`; los tokens de tema y fuentes se definen en `src/index.css`.
- No hay suite de tests instalada.
- `src/lib/contactValidation.ts` concentra límites, reglas de validación y mensajes del formulario de contacto sin depender de React ni del DOM.

## Desarrollo asistido por agentes (spec-driven)

Este portfolio se construyó con un flujo **spec-driven** asistido por agentes de código. El agente no escribe código por iniciativa propia: primero audita, después redacta una especificación y solo implementa cuando la spec está aprobada por una persona.

```mermaid
flowchart TD
    A["/frontend-audit<br/>specs/audits/NN-slug.md"] --> B["/spec<br/>specs/NN-slug.md · Borrador"]
    B --> C{"Revisión humana"}
    C -- "Ajustar" --> B
    C -- "Aprobar" --> D["/spec-impl<br/>rama spec-NN-slug"]
    D --> E["Verificación<br/>lint · build · criterios de aceptación"]
```

### Cómo está organizado

| Pieza                | Contenido                                                                                                              |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| **`AGENTS.md`**      | Contexto compartido para el agente: stack, comandos, convenciones y reglas duras del proyecto                          |
| **`specs/audits/`**  | Auditorías de solo lectura con hallazgos priorizados (Critical / High / Medium / Low) y referencia a archivo y línea    |
| **`specs/`**         | Especificaciones numeradas (`01` a `07`): alcance, modelo de datos, plan de implementación, criterios de aceptación, decisiones y riesgos |
| **`.opencode/skills/`** | Skills que acotan qué puede hacer el agente en cada etapa y cómo debe reportar                                      |

### Skills

| Skill             | Responsabilidad                                     | Artefacto                                                  |
| ----------------- | --------------------------------------------------- | ---------------------------------------------------------- |
| `/frontend-audit` | Audita código y UI sin modificar archivos           | `specs/audits/NN-slug.md`                                  |
| `/spec`           | Diseña la spec con preguntas antes de escribirla    | `specs/NN-slug.md` en estado `Borrador`                    |
| `/spec-impl`      | Implementa una spec `Aprobado` respetando su plan   | Rama `spec-NN-slug` + código revisado paso a paso          |

### Garantías del flujo

- **Spec como contrato.** Sin spec en estado `Aprobado` e invocación explícita de `/spec-impl`, el agente no modifica código fuente.
- **Aprobación humana.** El cambio de `Borrador` a `Aprobado` lo hace la persona que revisa; el agente no puede aprobar su propio trabajo.
- **Trazabilidad.** Cada spec nace de una auditoría y se implementa en su propia rama (`spec-01-…` a `spec-07-…`), con un plan que indica qué archivos toca cada paso.
- **Revisión incremental.** `/spec-impl` implementa un paso, muestra los archivos afectados y el diff, y espera confirmación antes del siguiente.
- **Sin improvisación.** Ante una ambigüedad que la spec no resuelve, frena, describe el problema y propone opciones. Lo que queda fuera de alcance no se implementa: se anota para otra spec.
- **Modo plan de solo lectura.** En Plan mode las skills no crean ni editan archivos, ni dentro ni fuera del proyecto.

### Ejemplo real

La `SPEC 07` partió de una auditoría del formulario de contacto: envío de la `access_key` de Web3Forms sin captcha ni validación. La spec acotó la solución (validación pura en `src/lib/contactValidation.ts`, hCaptcha, payload por allowlist, honeypot, sin backend propio), listó lo que quedaba fuera y se implementó en la rama `spec-07-formulario-contacto-seguro`.

## Autor

Leandro Lucas García Kristeff Secoff

# Leandro García Kristeff Secoff — Portfolio

Sitio personal de portfolio construido con React 19, TypeScript, Vite y Tailwind CSS v4.

## Stack

- React 19 + TypeScript
- Vite (servidor de desarrollo y build)
- Tailwind CSS v4
- Framer Motion (animaciones)
- Embla Carousel
- React Compiler (vía `babel-plugin-react-compiler`)

## Comandos

| Comando           | Propósito                                |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Inicia el servidor de desarrollo con HMR |
| `npm run build`   | Typecheck (`tsc -b`) y build a `dist/`   |
| `npm run lint`    | Ejecuta ESLint                           |
| `npm run preview` | Sirve el build de producción localmente  |

Gestor de paquetes: **npm** (`package-lock.json`).

## Despliegue

El sitio se despliega en Vercel, que autodetecta el proyecto Vite y publica la carpeta `dist/`. `vercel.json` define el rewrite SPA `/(.*)` → `/index.html` para que las rutas limpias (`/sobre-mi`, `/proyectos`, `/experiencia`, `/contacto`) funcionen al cargar directo o recargar. La base de Vite es `/`. `dist/` está en `.gitignore` y no se commitea.

## Estructura del proyecto

```
src/
  main.tsx      # Punto de entrada: monta <App /> en #root
  App.tsx       # Shell: Navbar + secciones (hero, skills, proyectos, about-me, career-journey)
  index.css     # Import de Tailwind, tokens @theme y fuentes (JetBrains Mono, Work Sans)
  data/         # Contenido estático: skills, proyectos, experiencias, navegación
  lib/          # Lógica de navegación por rutas limpias (sectionNavigation.ts)
  hooks/        # Hooks de React (useSectionNavigation.ts)
  components/   # Componentes de UI reutilizables y componentes de sección
  sections/     # Secciones de página
public/         # Assets estáticos
```

Notas de implementación:

- `verbatimModuleSyntax` está activado: usar `import type` para importaciones solo de tipo.
- No hay `tailwind.config.js`; los tokens de tema y fuentes se definen en `src/index.css`.
- No hay suite de tests instalada.

## Autor

Leandro Lucas García Kristeff Secoff

# Leandro García Kristeff Secoff — Portfolio

Sitio personal de portfolio construido con React 19, TypeScript, Vite y Tailwind CSS v4.

## Stack

- React 19 + TypeScript
- Vite (servidor de desarrollo y build)
- Tailwind CSS v4
- Framer Motion (animaciones)
- Embla Carousel
- hCaptcha (`@hcaptcha/react-hcaptcha`) en el formulario de contacto
- React Compiler (vía `babel-plugin-react-compiler`)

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

- `VITE_WEB3FORMS_ACCESS_KEY`: access key pública de Web3Forms.
- `VITE_WEB3FORMS_ACCESS_URL`: URL del endpoint de envío de Web3Forms.
- `VITE_HCAPTCHA_SITE_KEY`: sitekey de hCaptcha, obtenida desde la documentación oficial de Web3Forms o desde el panel del propietario.

No versionar valores de claves, sitekeys ni tokens: `.env.example` solo declara los nombres de las variables (salvo la URL pública del endpoint).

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

El sitio se despliega en Vercel, que autodetecta el proyecto Vite y publica la carpeta `dist/`. `vercel.json` define el rewrite SPA `/(.*)` → `/index.html` para que las rutas limpias (`/sobre-mi`, `/proyectos`, `/experiencia`, `/contacto`) funcionen al cargar directo o recargar. La base de Vite es `/`. `dist/` está en `.gitignore` y no se commitea. Antes de desplegar, configurar las variables de entorno del formulario en Vercel (incluida `VITE_HCAPTCHA_SITE_KEY`).

## Estructura del proyecto

```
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
```

Notas de implementación:

- `verbatimModuleSyntax` está activado: usar `import type` para importaciones solo de tipo.
- No hay `tailwind.config.js`; los tokens de tema y fuentes se definen en `src/index.css`.
- No hay suite de tests instalada.
- `src/lib/contactValidation.ts` concentra límites, reglas de validación y mensajes del formulario de contacto sin depender de React ni del DOM.

## Autor

Leandro Lucas García Kristeff Secoff

# Frontend audit — Navegación por rutas limpias y despliegue en Vercel

## General summary

**Scope auditado:** navegación interna y sincronización con la URL: `src/data/navigation.ts`, `src/components/navbar/Navbar.tsx`, `DesktopMenu.tsx`, `MobileMenu.tsx`, `src/sections/hero/HeroSections.tsx`, `src/components/ui/ButtonPrimary.tsx`, `src/components/ui/ActionButton.tsx`, `src/components/footer/BackToTopButton.tsx` y los `id` de sección en `HeroSections`, `ProjectsSection`, `AboutMeSections`, `CareerJourneySection` y `Footer`. Configuración de build y despliegue: `vite.config.ts`, `.github/workflows/deploy.yml`, `README.md`, `AGENTS.md` y ausencia de `vercel.json`.

**Dimensiones evaluadas:** React, TypeScript, Accesibilidad, Arquitectura, Best practices y configuración de despliegue. Visual design, Rendimiento y Responsive design no aplican a este alcance.

**Limitaciones:** revisión estática de código y configuración; no se ejecutó la aplicación ni se inspeccionó el panel de Vercel. El comportamiento de los rewrites en Vercel se contrastó con la documentación oficial de Vercel (`vercel.json` / guía de Vite).

**Contexto confirmado:** se busca eliminar el `#` de las URLs (por ejemplo `https://leandrogarciaks.vercel.app/contacto`) manteniendo el sitio como una sola página, y GitHub Pages deja de ser un destino de despliegue.

**Conteo:** 0 críticos · 2 altos · 3 medios · 1 bajo.

**Evaluación general:** la navegación actual funciona como anclas HTML clásicas y está bien cuidada en offset y movimiento reducido, pero no existe ningún mecanismo de rutas por pathname ni la configuración de rewrites que Vercel necesita para servir la SPA en rutas directas. Además, el repositorio sigue configurado y documentado para GitHub Pages pese a que el despliegue activo es Vercel, y hay controles con `href="#"` que seguirían dejando un `#` en la barra de direcciones.

---

## Findings

### Critical

Ninguno.

### High

#### 1. La navegación depende solo de fragmentos `#` y la URL no se mantiene sincronizada con la sección
- **Priority:** High
- **File and location:** `src/data/navigation.ts:8-12`, `src/components/navbar/DesktopMenu.tsx:14`, `src/components/navbar/MobileMenu.tsx:171-177`, `src/components/navbar/Navbar.tsx:9-14`, `src/sections/hero/HeroSections.tsx:45`, `src/components/footer/BackToTopButton.tsx:18-27`, `src/App.tsx:8-21`.
- **Problem:** todos los enlaces internos apuntan a fragmentos (`#inicio`, `#sobre-mi`, `#proyectos`, `#experiencia`, `#contacto`) y no existe router ni manejo de la History API. No hay lógica para mapear un `pathname` a una sección, para posicionar la página al cargar una ruta directa ni para responder a `popstate` (atrás/adelante). El botón flotante «Volver al inicio» solo ejecuta `window.scrollTo` sin actualizar la URL, por lo que tras navegar a `#contacto` y volver arriba la URL sigue mostrando `#contacto`.
- **Impact:** no es posible tener URLs limpias tipo `/contacto`; los enlaces compartidos arrastran `#`; al migrar a rutas, una carga directa o un refresh en `/contacto` quedaría en el inicio del documento salvo que se implemente inicialización y sincronización con el historial. La URL también puede quedar desalineada de la posición real del usuario.
- **Recommendation:** definir un mapa tipado ruta ↔ `id` de sección como fuente de verdad; interceptar el click normal en enlaces internos para hacer `history.pushState` y desplazar a la sección, conservando el comportamiento nativo para click medio o Ctrl/Cmd; al cargar, resolver `location.pathname` y hacer scroll instantáneo a la sección correspondiente; escuchar `popstate` para atrás/adelante; considerar `history.scrollRestoration = "manual"` para que el navegador no pise el scroll por sección; normalizar barra final y redirigir rutas desconocidas a `/`. Mantener `href` reales (`/contacto`) en los `<a>` para semántica, SEO y apertura en nueva pestaña. El botón «Volver al inicio» debería además actualizar la ruta a `/`.

#### 2. No existe configuración de rewrites de Vercel para servir la SPA en rutas directas
- **Priority:** High
- **File and location:** raíz del repositorio (no existe `vercel.json`), `vite.config.ts:8-15`.
- **Problem:** el sitio se sirve en Vercel como build estático de Vite, pero no hay ningún rewrite que dirija las rutas del cliente a `/index.html`. Hoy el problema queda oculto porque la navegación usa fragmentos y el único path solicitado es `/`; al pasar a `/contacto`, entrar directo, recargar o abrir el enlace en una pestaña nueva hará que Vercel busque un archivo inexistente y responda 404.
- **Impact:** bloquea por completo las rutas limpias en producción: la navegación interna podría funcionar con `pushState`, pero cualquier acceso directo o recarga en `/contacto` fallaría.
- **Recommendation:** agregar `vercel.json` en la raíz con la configuración estándar para SPA de Vite:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

El rewrite solo se aplica cuando no existe un archivo o función para la ruta solicitada, por lo que los assets de `/assets/...` se siguen sirviendo normalmente. No hace falta declarar build ni `outputDirectory`: Vercel autodetecta Vite.

### Medium

#### 3. El proyecto y la documentación siguen acoplados a GitHub Pages aunque el despliegue activo es Vercel
- **Priority:** Medium
- **File and location:** `vite.config.ts:4,8-9`, `.github/workflows/deploy.yml:1-45`, `README.md:25-27`, `AGENTS.md:19,43`, `specs/audits/05-footer-audit.md` (contexto histórico).
- **Problem:** `vite.config.ts` importa `env` de `node:process` y define `base` como `/portfolio/` cuando `GITHUB_ACTIONS === "true"`. El workflow publica en GitHub Pages al hacer push a `staging` y tanto `README.md` como `AGENTS.md` documentan ese despliegue y la base `/portfolio/`. En Vercel, sin esa variable, la base ya resuelve a `/`, así que hoy el build de producción es el correcto, pero el repositorio mantiene dos configuraciones de build distintas y un pipeline que ya no se quiere usar.
- **Impact:** configuración y documentación engañosas; un push a `staging` seguiría ejecutando un deploy a GitHub Pages; el `base` condicional complica razonar sobre rutas absolutas (`/contacto`) y puede generar artefactos distintos según el entorno.
- **Recommendation:** dado que GitHub Pages deja de usarse, simplificar `vite.config.ts` eliminando el `base` condicional y el import de `node:process` (base `/` por defecto), eliminar `.github/workflows/deploy.yml` y actualizar `README.md` y `AGENTS.md` para describir el despliegue en Vercel.

#### 4. Destinos internos duplicados y sin vínculo tipado con los `id` de las secciones
- **Priority:** Medium
- **File and location:** `src/data/navigation.ts:7-13`, `src/components/navbar/Navbar.tsx:10`, `src/sections/hero/HeroSections.tsx:45`, `src/sections/hero/HeroSections.tsx:9`, `src/sections/projects/ProjectsSection.tsx:8`, `src/sections/about-me/AboutMeSections.tsx:26`, `src/sections/career-journey/CareerJourneySection.tsx:10`, `src/components/footer/Footer.tsx:9`.
- **Problem:** los destinos de navegación están repartidos: `navigation.ts` define los cinco fragmentos del menú, pero el logo del navbar hardcodea `#inicio` y el botón «Ver proyectos» del Hero hardcodea `#proyectos`. A su vez, los `id` de las secciones viven como strings sueltos en cada componente y nada relaciona ambos lados (el tipo `navigationLink` no restringe `url` a un destino existente).
- **Impact:** al cambiar los fragmentos por paths hay que tocar varios archivos y cualquier renombre de un `id` de sección deja enlaces muertos sin error de TypeScript ni de build. Es la misma deuda que llevó a que el logo y el CTA del Hero queden fuera de `navigation.ts`.
- **Recommendation:** centralizar en `src/data/navigation.ts` un tipo de `sectionId` (unión literal de los cinco `id`) y un mapa `{ name, path, sectionId }`; derivar de ahí los enlaces del menú, el logo y el CTA del Hero (o exportar helpers para obtener `path`/`sectionId`), y usar ese tipo en los componentes de sección si se quiere validar que cada `id` exista.

#### 5. Tres CTA con `href="#"` agregan un `#` a la URL y no llevan a ningún destino real
- **Priority:** Medium
- **File and location:** `src/sections/about-me/AboutMeSections.tsx:64-70`, `src/sections/projects/ProjectsSection.tsx:22-27`, `src/components/sections/proyect/ProjectGrid.tsx:58-63`, `src/components/ui/ActionButton.tsx:59-64`.
- **Problem:** «Conocer mi perfil», «Explorar proyectos» y «Ver más proyectos» (cuando ya se muestran los 6 proyectos) se renderizan como `<a href="#">` sin destino. Al clickearlos, el navegador agrega `#` a la URL actual y salta al inicio del documento.
- **Impact:** contradicen el objetivo de no mostrar `#` en la URL, parecen controles funcionales pero no hacen nada útil y el enlace vacío es ruido para navegación asistida. En el caso de «Explorar proyectos», ya estando dentro de la sección de proyectos, el salto al inicio es especialmente confuso.
- **Recommendation:** definir el destino real de cada CTA (ruta, ancla con sentido o eliminación) o, mientras no exista destino, dejar de renderizarlo como enlace activo (botón deshabilitado o quitar el `href`). No usar `#` como placeholder en ningún control nuevo. Si se decide no resolverlo en esta iteración, debe quedar documentado como pendiente fuera de alcance.

### Low

#### 6. Al navegar entre secciones no se gestiona el foco ni se anuncia el cambio de sección
- **Priority:** Low
- **File and location:** `src/components/navbar/DesktopMenu.tsx:13-18`, `src/components/navbar/MobileMenu.tsx:171-177`, `src/sections/hero/HeroSections.tsx:45`, `src/components/ui/ButtonPrimary.tsx:15-37`.
- **Problem:** al pulsar un enlace del menú o un CTA el foco permanece en el enlace de origen y solo se desplaza el viewport; ningún encabezado o sección recibe foco. En móvil, además, el menú se cierra y el foco vuelve al botón hamburguesa, no al destino.
- **Impact:** usuarios de teclado y lectores de pantalla no tienen indicación del cambio de sección y deben tabular desde el inicio del documento o desde el navbar para alcanzar el contenido; impacto bajo porque el contenido sigue siendo accesible manualmente.
- **Recommendation:** al completar la navegación por ruta, mover el foco al encabezado o contenedor de la sección destino con `tabIndex={-1}` y `focus({ preventScroll: true })` (estilo de foco discreto para foco programático), o al menos evaluar el patrón en la spec de implementación. Mantener los estilos `focus-visible` existentes para la navegación con Tab.

---

## Correctly implemented aspects

- Los cinco destinos del menú existen como `id` en el DOM (`inicio`, `sobre-mi`, `proyectos`, `experiencia`, `contacto`) y todas las secciones tienen `scroll-mt-20` (`HeroSections.tsx:9`, `ProjectsSection.tsx:9`, `AboutMeSections.tsx:27`, `CareerJourneySection.tsx:10`, `Footer.tsx:10`), que compensa correctamente el navbar sticky de `h-20`.
- `src/index.css:26-34` declara `scroll-behavior: smooth` y lo desactiva bajo `prefers-reduced-motion: reduce`; `BackToTopButton.tsx:19-26` también consulta la preferencia antes de hacer scroll.
- Los enlaces del navbar y CTA conservan `<a href>` reales con clases `focus-visible`, buena base para mantener enlaces semánticos al pasar a paths.
- `MobileMenu` libera el bloqueo de scroll y cierra el menú antes de completar el click (`MobileMenu.tsx:75-78`); ese orden debe conservarse cuando el click pase a manejar `pushState` y scroll programático.
- El proyecto no tiene dependencias de routing instaladas; una solución con History API y un hook propio evita sumar React Router para cinco secciones de una misma página.
- En Vercel, `vite.config.ts:9` resuelve `base` a `/` porque `GITHUB_ACTIONS` no está definido, por lo que el build actual ya se sirve desde la raíz del dominio.

## Conclusion and suggested next steps

- Crear una spec que implemente: `vercel.json` con rewrite SPA; rutas limpias por sección (`/`, `/sobre-mi`, `/proyectos`, `/experiencia`, `/contacto`) con mapa tipado en `src/data/navigation.ts`; hook/módulo compartido para click, `pushState`, scroll inicial, `popstate`, normalización de barra final y fallback de rutas desconocidas a `/`; integración en `Navbar`, `DesktopMenu`, `MobileMenu`, `HeroSections` y `BackToTopButton`.
- Incluir en la misma spec la limpieza de GitHub Pages: quitar el `base` condicional de `vite.config.ts`, eliminar `.github/workflows/deploy.yml` y actualizar `README.md` y `AGENTS.md`.
- Tratar los CTAs con `href="#"` como decisión de producto separada (destino real o deshabilitarlos); si se dejan fuera de alcance, documentarlo explícitamente.
- Verificar con `npm run lint`, `npm run build`, prueba manual local con `npm run preview` (click en cada enlace, carga directa y refresh en `/contacto`, atrás/adelante, apertura en pestaña nueva, ruta inexistente, menú móvil, `prefers-reduced-motion`) y, tras desplegar en Vercel, repetir la carga directa sobre `https://leandrogarciaks.vercel.app/contacto`.
- Esta auditoría no modifica archivos de aplicación; la implementación queda pendiente de revisión y aprobación de la spec correspondiente (`specs/06-...md`).

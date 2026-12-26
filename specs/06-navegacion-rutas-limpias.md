# SPEC 06 — Navegación por rutas limpias y despliegue en Vercel

> **Estado:** Aprobado
> **Depende de:** SPEC 05
> **Fecha:** 2026-12-26
> **Objetivo:** Implementar rutas limpias por sección (`/`, `/sobre-mi`, `/proyectos`, `/experiencia`, `/contacto`) con History API, foco accesible y rewrites de Vercel, retirando GitHub Pages y los enlaces `href="#"`.

## Por qué existe esta especificación

La auditoría `specs/audits/06-navegacion-rutas-limpias-audit.md` confirmó que el sitio funciona como una sola página con anclas `#`, que no existe ningún manejo de `pathname`, que Vercel no tiene rewrites para rutas directas y que el repositorio sigue configurado y documentado para GitHub Pages. Además, tres CTA usan `href="#"` como placeholder y agregan un `#` a la URL.

Esta spec reemplaza las anclas por rutas limpias sin instalar un router, agrega la configuración mínima de Vercel y retira la configuración de GitHub Pages. También neutraliza los CTA sin destino para que ningún clic agregue `#` a la URL, sin inventar destinos de producto.

## Alcance

**Dentro:**

- Crear `vercel.json` en la raíz con `$schema` y rewrite SPA `{ "source": "/(.*)", "destination": "/index.html" }`, sin declarar build ni `outputDirectory`.
- Centralizar en `src/data/navigation.ts` los tipos `SectionId` y `NavigationPath`, el mapa `sectionPaths`, y `navigationLinks` con `{ id, name, path, sectionId }`; eliminar el campo `url` y renombrar `navigationLink` a `NavigationLink`.
- Tipar con `SectionId` el `id` de las cinco secciones raíz: `HeroSections` (`inicio`), `ProjectsSection` (`proyectos`), `AboutMeSections` (`sobre-mi`), `CareerJourneySection` (`experiencia`) y `Footer` (`contacto`).
- Derivar de `sectionPaths` el `href` del logo del Navbar (`/`) y del CTA «Ver proyectos» del Hero (`/proyectos`).
- Agregar `tabIndex={-1}` y `focus:outline-none` a las cinco raíces de sección para poder recibir foco programático.
- Crear `src/lib/sectionNavigation.ts` con la lógica de History API, resolución de rutas, scroll, foco y normalización.
- Crear `src/hooks/useSectionNavigation.ts` y montarlo una sola vez en `src/App.tsx` para la carga inicial, la normalización de URL y el listener de `popstate`.
- Al hacer click normal en un enlace interno: `preventDefault`, `history.pushState` si el `pathname` cambia, scroll suave a la sección (instantáneo con `prefers-reduced-motion: reduce`) y foco programático en la sección destino.
- Conservar el comportamiento nativo para click medio, Ctrl/Cmd/Shift/Alt+click: el `<a>` mantiene un `href` real y abre la ruta en pestaña nueva.
- Al cargar una ruta directa o recargar: resolver el `pathname`, normalizar con `history.replaceState` si hace falta, hacer scroll instantáneo a la sección y no mover el foco.
- Escuchar `popstate` para atrás/adelante: resolver el `pathname`, hacer scroll instantáneo y mover el foco a la sección; no agregar entradas de historial.
- Normalizar `/contacto/` a `/contacto` y redirigir con `replaceState` a `/` cualquier ruta que no sea exactamente una de las cinco rutas canónicas (por ejemplo `/contact`, `/proyecto`, `/inicio` o `/no-existe`); no hay coincidencias aproximadas ni página 404.
- Configurar `history.scrollRestoration = "manual"` mientras el hook está montado y restaurar el valor previo al desmontar.
- Actualizar `BackToTopButton` para que navegue a `/inicio` con `navigateToSection`, actualizando la URL y el foco además del scroll.
- Mantener en `MobileMenu` el orden de cierre: liberar el bloqueo de scroll y cerrar el menú antes de ejecutar la navegación.
- Extender `ButtonPrimary` con un `onClick` opcional para poder interceptar el click del CTA «Ver proyectos» sin perder el `href`.
- Neutralizar los tres CTA con `href="#"` («Conocer mi perfil» en `AboutMeSections`, «Explorar proyectos» en `ProjectsSection` y el segundo «Ver más proyectos» en `ProjectGrid`): quitar el `href` y renderizarlos como elemento no interactivo con `aria-disabled="true"` siguiendo el patrón existente de `ButtonSecondary`.
- Agregar `actionButtonDisabled` en `src/components/ui/buttonStyles.ts` y hacer que `ActionButton` renderice un `<span aria-disabled="true">` cuando no recibe ni `href` ni `onClick`.
- Simplificar `vite.config.ts`: eliminar el import de `node:process` y la propiedad `base`.
- Eliminar `.github/workflows/deploy.yml`.
- Actualizar `README.md` y `AGENTS.md` para describir el despliegue en Vercel, el rewrite de `vercel.json`, la base `/` y los nuevos `src/lib/` y `src/hooks/`.
- Verificar con `npm run lint`, `npm run build`, prueba manual en `npm run dev` y `npm run preview`, y comprobación posterior al deploy en `https://leandrogarciaks.vercel.app/contacto`.

**Fuera de alcance (para especificaciones futuras):**

- Definir destinos reales para «Conocer mi perfil», «Explorar proyectos» o el «Ver más proyectos» final, o cambiar sus textos e iconos.
- Actualizar la URL durante el scroll manual (scrollspy).
- Migrar hashes viejos (`/#contacto`) a rutas limpias.
- Hacer fuzzy matching de rutas o redirigir rutas mal escritas a una sección aproximada.
- Crear una página 404.
- Cambiar el diseño visual de las secciones, el copy del sitio o la numeración de secciones.
- Modificar la visibilidad, el umbral o la posición de `BackToTopButton` más allá de su acción de navegación.
- Instalar React Router u otra dependencia de routing.
- Agregar pruebas automatizadas, analítica o prerender/SSR.

## Modelo de datos

`src/data/navigation.ts` pasa a ser la fuente de verdad de rutas y secciones:

```ts
export type SectionId =
  "inicio" | "sobre-mi" | "proyectos" | "experiencia" | "contacto";

export type NavigationPath =
  "/" | "/sobre-mi" | "/proyectos" | "/experiencia" | "/contacto";

export interface NavigationLink {
  id: number;
  name: string;
  path: NavigationPath;
  sectionId: SectionId;
}

export const sectionPaths: Record<SectionId, NavigationPath> = {
  inicio: "/",
  "sobre-mi": "/sobre-mi",
  proyectos: "/proyectos",
  experiencia: "/experiencia",
  contacto: "/contacto",
};

export const navigationLinks: NavigationLink[] = [
  { id: 1, name: "Inicio", path: "/", sectionId: "inicio" },
  { id: 2, name: "Sobre mí", path: "/sobre-mi", sectionId: "sobre-mi" },
  { id: 3, name: "Proyectos", path: "/proyectos", sectionId: "proyectos" },
  {
    id: 4,
    name: "Experiencia",
    path: "/experiencia",
    sectionId: "experiencia",
  },
  { id: 5, name: "Contacto", path: "/contacto", sectionId: "contacto" },
];
```

- La ruta canónica de `inicio` es `/`; `/inicio` es una ruta desconocida y se redirige a `/`.
- Cada sección declara `const sectionId: SectionId = "inicio";` (con su literal correspondiente) y lo usa en `id={sectionId}`.
- `src/lib/sectionNavigation.ts` no persiste datos y expone la API de navegación:

```ts
resolveSection(pathname: string): { sectionId: SectionId; path: NavigationPath };
navigateToSection(
  sectionId: SectionId,
  options?: { history?: "push" | "replace" | "none"; behavior?: "instant" | "smooth" },
): void;
handleSectionLinkClick(event: MouseEvent<HTMLAnchorElement>, sectionId: SectionId): void;
initSectionNavigation(): () => void;
```

- `resolveSection` recorta la barra final (salvo en `/`) y solo reconoce las cinco rutas de `sectionPaths`; cualquier otra ruta, incluida `/inicio` o una mal escrita como `/contact`, devuelve `inicio` + `/`. No hace fuzzy matching.
- `navigateToSection` escribe la historia con `pushState` o `replaceState` solo si el `pathname` destino difiere del actual; luego hace `scrollIntoView({ block: "start", behavior })` sobre `document.getElementById(sectionId)` (respeta `scroll-mt-20`) y enfoca el elemento con `focus({ preventScroll: true })`. Si `prefers-reduced-motion: reduce` está activo, usa siempre `behavior: "instant"`.
- `handleSectionLinkClick` retorna sin llamar a `preventDefault` si el evento ya fue prevenido, si no es click primario o si tiene `metaKey`, `ctrlKey`, `shiftKey` o `altKey`; en caso contrario previene el default y llama a `navigateToSection` con `history: "push"` y `behavior: "smooth"`.
- `initSectionNavigation` guarda el valor previo de `history.scrollRestoration`, lo seteaa en `"manual"`, normaliza la URL inicial con `replaceState` si no es canónica, hace scroll instantáneo a la sección resuelta sin mover el foco, registra el listener de `popstate` (scroll instantáneo y foco, sin escribir historial) y devuelve una función de cleanup que restaura `scrollRestoration` y quita el listener.
- `src/hooks/useSectionNavigation.ts` es un hook sin estado que ejecuta `initSectionNavigation()` dentro de un `useEffect` y devuelve su cleanup.
- No hay estado global, contexto ni persistencia nueva.

## Plan de implementación

1. **Agregar `vercel.json`.** Crear `vercel.json` en la raíz con `$schema: "https://openapi.vercel.sh/vercel.json"` y `rewrites: [{ "source": "/(.*)", "destination": "/index.html" }]`. Prueba manual: `npm run build` sigue pasando y el JSON es válido.

2. **Crear el módulo de navegación.** En `src/lib/sectionNavigation.ts` implementar `resolveSection`, `navigateToSection`, `handleSectionLinkClick` e `initSectionNavigation` según el modelo de datos, usando `sectionPaths` de `src/data/navigation.ts` y `window.matchMedia("(prefers-reduced-motion: reduce)")` para el scroll instantáneo. Prueba manual: `npm run build` compila sin errores y el módulo no se importa todavía desde componentes.

3. **Migrar el modelo de datos y cablear los enlaces.** En `src/data/navigation.ts` reemplazar la interfaz y los enlaces por los tipos, `sectionPaths` y `navigationLinks` definidos arriba. Tipar el `id` de cada sección raíz con `SectionId` y agregar `tabIndex={-1}` y `focus:outline-none` en `HeroSections`, `ProjectsSection`, `AboutMeSections`, `CareerJourneySection` y `Footer`. Actualizar `DesktopMenu` y `MobileMenu` para usar `NavigationLink`, `href={link.path}` y `handleSectionLinkClick(event, link.sectionId)`; en `MobileMenu`, ejecutar `unlockScroll()` y `setIsActive(false)` antes de llamar al handler y usar `link.path` como `key`. Actualizar el logo de `Navbar` a `href={sectionPaths.inicio}` con el handler de `inicio`. Extender `ButtonPrimary` con `onClick?: MouseEventHandler<HTMLAnchorElement>` y usarlo en el CTA «Ver proyectos» del Hero con `href={sectionPaths.proyectos}` y handler de `proyectos`. En `BackToTopButton`, reemplazar el `window.scrollTo` y la consulta de movimiento reducido por `navigateToSection("inicio", { history: "push", behavior: "smooth" })`. Prueba manual: cada enlace del menú, el logo, el CTA del Hero y el botón flotante cambian la URL a la ruta limpia sin `#`, hacen scroll a la sección y mueven el foco; Ctrl/Cmd+click abre la ruta en pestaña nueva.

4. **Inicializar la navegación al cargar.** Crear `src/hooks/useSectionNavigation.ts` y llamarlo una sola vez dentro de `App.tsx`. Prueba manual: con `npm run dev` y `npm run preview`, cargar `/contacto` directo o recargar muestra la página posicionada en el Footer sin animación de scroll y sin mover el foco; atrás/adelante entre secciones actualiza scroll y foco; `/contacto/` queda en `/contacto`; `/inicio`, `/contact` y una ruta inexistente como `/no-existe` quedan en `/` sin agregar entradas al historial; `/contacto` y `/sobre-mi` siguen resolviendo a su sección; el scroll manual no cambia la URL.

5. **Neutralizar los CTA con `href="#"`.** Agregar `actionButtonDisabled` en `src/components/ui/buttonStyles.ts` con la misma estética deshabilitada de `buttonSecondaryDisabled` (`border border-border text-secondary-text cursor-not-allowed`). En `ActionButton.tsx`, si existe `href` renderizar el `<a>`, si existe `onClick` renderizar el `<button type="button">` y si no existe ninguno renderizar `<span aria-disabled="true">` con las clases base, `actionButtonDisabled` y `classAddicional`, conservando texto e icono. Quitar `href="#"` de «Conocer mi perfil» (`AboutMeSections.tsx`), «Explorar proyectos» (`ProjectsSection.tsx`) y el segundo «Ver más proyectos» (`ProjectGrid.tsx`). Prueba manual: los tres controles se ven deshabilitados, no son enfocables ni clickeables, no cambian la URL ni hacen scroll; el primer «Ver más proyectos» con `onClick` sigue expandiendo de 3 a 6 proyectos; `grep -rn 'href="#"' src` no devuelve resultados.

6. **Retirar GitHub Pages y actualizar documentación.** En `vite.config.ts` eliminar el import de `node:process` y la línea de `base`, dejando solo los plugins. Eliminar `.github/workflows/deploy.yml`. En `README.md`, reescribir `## Despliegue` para describir el deploy en Vercel con autodetección de Vite y el rewrite SPA de `vercel.json`, y agregar `lib/` y `hooks/` a la estructura del proyecto. En `AGENTS.md`, actualizar las notas de build para indicar base `/` por defecto y rewrites de Vercel, reemplazar la sección de deploy (sin workflow de GitHub Actions ni GitHub Pages) por el despliegue en Vercel, y agregar `src/lib/sectionNavigation.ts` y `src/hooks/useSectionNavigation.ts` al layout. Prueba manual: `npm run lint` y `npm run build` pasan; no quedan referencias a `/portfolio/` ni a GitHub Pages como despliegue activo.

## Criterios de aceptación

- [ ] `npm run lint` finaliza sin errores.
- [ ] `npm run build` finaliza sin errores de TypeScript ni de Vite.
- [ ] Existe `vercel.json` en la raíz con `$schema` y el rewrite `/(.*)` → `/index.html`, sin `build` ni `outputDirectory`.
- [ ] `src/data/navigation.ts` exporta `SectionId`, `NavigationPath`, `NavigationLink`, `sectionPaths` y `navigationLinks`.
- [ ] `navigationLinks` contiene las cinco entradas con `path` y `sectionId`, y ninguna tiene `url`, `#` ni `/inicio`.
- [ ] El logo del Navbar tiene `href="/"`, el CTA «Ver proyectos» del Hero tiene `href="/proyectos"` y los enlaces del menú usan las cinco rutas canónicas.
- [ ] Los `id` de `HeroSections`, `ProjectsSection`, `AboutMeSections`, `CareerJourneySection` y `Footer` están tipados como `SectionId` y sus raíces tienen `tabIndex={-1}` y `focus:outline-none`.
- [ ] `src/lib/sectionNavigation.ts` exporta `resolveSection`, `navigateToSection`, `handleSectionLinkClick` e `initSectionNavigation`.
- [ ] `useSectionNavigation` se invoca una sola vez en `App.tsx` y no se agregó ninguna dependencia de routing en `package.json`.
- [ ] Al clickear cada enlace del menú, el logo, el CTA «Ver proyectos» y el botón flotante, la URL cambia a su ruta canónica sin recargar la página y sin `#`.
- [ ] Tras esa navegación, la página queda posicionada en la sección destino respetando el offset de `scroll-mt-20`, con scroll suave salvo con `prefers-reduced-motion: reduce`.
- [ ] Tras clickear un enlace interno, el foco queda en la sección destino y no en el enlace de origen.
- [ ] Ctrl/Cmd/Shift/Alt+click o click medio sobre un enlace interno conserva el comportamiento nativo y abre la ruta en una pestaña nueva.
- [ ] Cargar directo o recargar `/`, `/sobre-mi`, `/proyectos`, `/experiencia` y `/contacto` en `npm run preview` muestra la sección correspondiente con scroll instantáneo y sin mover el foco.
- [ ] En atrás/adelante del navegador, la URL, el scroll y el foco se actualizan a la sección correspondiente sin agregar entradas de historial.
- [ ] `/contacto/` normaliza la URL a `/contacto` sin agregar entradas al historial.
- [ ] Las rutas mal escritas o no canónicas (`/contact`, `/proyecto`, `/inicio`, `/no-existe`) redirigen a `/` con `replaceState`, sin agregar entradas al historial, sin mostrar 404 y sin coincidencias aproximadas.
- [ ] `history.scrollRestoration` es `"manual"` mientras el hook está montado y se restaura el valor previo al desmontarlo.
- [ ] El scroll manual no modifica la URL ni agrega entradas al historial.
- [ ] Clickear un enlace ya activo (mismo `pathname`) hace scroll y foco a la sección sin duplicar la entrada del historial.
- [ ] En móvil, al pulsar un enlace el menú se cierra, se libera el `overflow` de `html` y `body`, y luego la página hace scroll a la sección con el foco en el destino.
- [ ] Con `prefers-reduced-motion: reduce` activo, toda navegación por click es instantánea.
- [ ] El botón «Volver al inicio» actualiza la URL a `/` (sin duplicar entrada si ya está en `/`), hace scroll al inicio y enfoca la sección `inicio`.
- [ ] Ningún archivo de `src/` contiene `href="#"`.
- [ ] «Conocer mi perfil», «Explorar proyectos» y el segundo «Ver más proyectos» se renderizan como elementos no interactivos con `aria-disabled="true"`, sin `href`, conservando su texto e icono.
- [ ] Al clickear esos tres CTA no cambia la URL, no se agrega `#` y no hay scroll al inicio.
- [ ] El primer «Ver más proyectos» sigue expandiendo los proyectos de 3 a 6 con `onClick`.
- [ ] `vite.config.ts` no importa `node:process` ni define `base`.
- [ ] `.github/workflows/deploy.yml` ya no existe.
- [ ] `README.md` y `AGENTS.md` describen el despliegue en Vercel, el rewrite de `vercel.json` y la base `/`, y no mencionan `/portfolio/` ni GitHub Pages como despliegue activo.
- [ ] Después de desplegar en Vercel, la carga directa de `https://leandrogarciaks.vercel.app/contacto` devuelve la aplicación y muestra la sección de contacto.

## Decisiones

- **Sí:** History API con un módulo propio (`src/lib/sectionNavigation.ts`) y un hook de inicialización. Son cinco destinos en una sola página y no se justifica sumar React Router.
- **Sí:** centralizar `path`, `sectionId` y `sectionPaths` en `src/data/navigation.ts` y tipar los `id` de sección con `SectionId`. Renombrar una sección o su ruta deja de producir enlaces muertos silenciosos.
- **Sí:** la URL se actualiza solo en navegación explícita (click, carga directa, atrás/adelante, volver arriba). Se descartó el scrollspy porque agrega listeners y complejidad para un beneficio marginal y puede chocar con la restauración de scroll.
- **Sí:** `pushState` en clicks internos y en «Volver al inicio» solo cuando el `pathname` cambia; `replaceState` para normalizaciones. Atrás devuelve al usuario a la sección anterior sin duplicar entradas.
- **Sí:** scroll instantáneo en carga inicial y `popstate`, y suave en clicks salvo movimiento reducido. Se usa `behavior: "instant"` explícito porque el `scroll-behavior: smooth` global de `src/index.css` también aplica a `behavior: "auto"`.
- **Sí:** foco en la raíz de la sección (`tabIndex={-1}` + `focus({ preventScroll: true })`) tras click y `popstate`, no en la carga inicial. Evita anillos de foco sobre contenedores no interactivos con `focus:outline-none` y no requiere modificar `LabelSection`.
- **Sí:** neutralizar los CTA sin destino con `aria-disabled="true"` siguiendo el patrón de `ButtonSecondary`. Resuelve el `#` en la URL sin inventar destinos de producto; los destinos reales van en otra spec.
- **Sí:** redirigir a `/` con `replaceState` toda ruta que no sea canónica (incluidas `/inicio` y errores de tipeo como `/contact`), y normalizar la barra final. Es más simple que una página 404, evita adivinar destinos y mantiene al usuario dentro del sitio.
- **No:** hacer fuzzy matching ni redirigir `/contact` a `/contacto`. Un error de tipeo vuelve al inicio; la corrección silenciosa agregaría lógica y resultados impredecibles.
- **No:** migrar hashes viejos como `/#contacto`. Son enlaces heredados de una navegación que se retira y no justifican lógica adicional; queda documentado como fuera de alcance.
- **No:** instalar React Router ni agregar tests automatizados. No hay suite de tests en el proyecto y el alcance es acotado.
- **Sí:** incluir en esta spec la limpieza de GitHub Pages (`vite.config.ts`, workflow y documentación). Mantener dos configuraciones de build y un pipeline activo que ya no se usa era parte del hallazgo.
- **Sí:** `vercel.json` solo declara rewrites. Vercel autodetecta Vite y el directorio `dist`.

## Riesgos

| Riesgo                                                                                                           | Mitigación                                                                                                                     |
| ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Vercel devuelve 404 en `/contacto` si el rewrite falta o está mal escrito.                                       | Agregar `vercel.json` con el rewrite `/(.*)` → `/index.html` y verificar la carga directa en producción tras el deploy.        |
| Un enlace externo o compartido con una ruta mal escrita como `/contact` deja de llevar al contacto y cae en `/`. | Es el comportamiento acordado; los enlaces internos se generan desde `sectionPaths` y no pueden quedar mal escritos.           |
| El `scroll-behavior: smooth` global vuelve suave el scroll inicial y el de `popstate`.                           | Pasar siempre `behavior: "instant"` en carga inicial y `popstate`, y verificarlo con recarga sobre `/contacto`.                |
| La restauración automática del navegador pisa el scroll por sección al recargar o volver atrás.                  | Poner `history.scrollRestoration = "manual"` al montar y restaurar el valor previo en el cleanup.                              |
| React `StrictMode` monta y desmonta el efecto dos veces en desarrollo y duplica listeners.                       | Devolver cleanup que quita el listener de `popstate` y restaura `scrollRestoration`; la normalización de URL es idempotente.   |
| El menú móvil mantiene bloqueado el `overflow` y la página no scrollea al navegar.                               | Liberar scroll y cerrar el menú antes de llamar al handler de navegación y probarlo en viewport móvil.                         |
| `focus({ preventScroll: true })` seguido de un scroll en curso puede desincronizar el foco y la posición.        | Hacer el scroll en `navigateToSection` y enfocar después con `preventScroll: true`; verificar en cada enlace y con `popstate`. |
| Quitar el `href="#"` deja los CTA sin estilos de deshabilitado o con apariencia de enlace activo.                | Reutilizar el patrón visual de `ButtonSecondary` con `actionButtonDisabled` y revisar visualmente los tres CTA.                |
| Enlaces compartidos viejos con `#contacto` dejan de comportarse como antes.                                      | Es un efecto aceptado y documentado como fuera de alcance; los nuevos enlaces usan rutas limpias.                              |

## Qué NO está en esta especificación

- Definir destinos reales ni cambiar textos o iconos de «Conocer mi perfil», «Explorar proyectos» o el segundo «Ver más proyectos».
- Actualizar la URL mientras el usuario scrollea manualmente (scrollspy).
- Migrar hashes viejos (`/#contacto`) a rutas limpias.
- Hacer fuzzy matching de rutas o redirigir rutas mal escritas a una sección aproximada.
- Crear una página 404.
- Instalar React Router u otra dependencia de routing.
- Rediseñar secciones, cambiar copy o alterar la numeración.
- Cambiar la lógica de visibilidad, umbral o posición de `BackToTopButton`.
- Agregar pruebas automatizadas, analítica o prerender/SSR.

Cada una de esas, si llega, va en su propia especificación.

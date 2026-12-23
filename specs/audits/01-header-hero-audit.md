# Frontend audit — Header (Navbar) y Hero

![Referencia header y hero](./assets/01-header-hero-reference.png)

## General summary

**Scope auditado:** `src/components/navbar/*`, `src/sections/hero/HeroSections.tsx`, `src/index.css`, `index.html` y dependencias directas (`src/data/navigation.ts`, `ButtonPrimary.tsx`, `ButtonSecondary.tsx`, `SocialLinks.tsx`, secciones destino de anclas).

**Dimensiones evaluadas:** Visual design (contra captura de referencia), React, TypeScript, CSS/Tailwind, Accesibilidad, Responsive design, Rendimiento, Arquitectura y Best practices.

**Limitación:** se comparó la captura de referencia contra el código; no se ejecutó la app ni se capturó la UI renderizada. Las diferencias visuales se derivan de clases y estructura del código.

**Decisiones confirmadas para la implementación:**
1. Logo pasa a `Leandro.dev`.
2. Se elimina el botón “Un poco de lo que hago” y la animación de fondo (`FieldCanvas` y relacionados).
3. Label del menú corregido a “Sobre mí”.
4. Se mantienen los textos actuales del proyecto.
5. Implementación mobile first.

**Conteo:** 0 críticos · 4 altos · 5 medios · 3 bajos.

## Findings

### Critical
Ninguno.

### High

#### 1. Enlaces del menú apuntan a anclas inexistentes
- **File and location:** `src/data/navigation.ts:7-13`, `src/components/navbar/DesktopMenu.tsx:14`, `src/components/navbar/MobileMenu.tsx:114`
- **Problem:** los `href` son `#inicio`, `#sobre-mi`, `#proyectos`, `#experiencia`, `#contacto`, pero el único `id` de sección es `id="hero"` (`HeroSections.tsx:22`).
- **Impact:** la navegación del header no funciona; además el label “Sobre mi” no coincide con la corrección ortográfica decidida.
- **Recommendation:** asignar `id` a Hero (`inicio`), About me (`sobre-mi`), Projects (`proyectos`), Career journey (`experiencia`) y Footer (`contacto`), con `scroll-mt` para compensar el navbar sticky; corregir el label a “Sobre mí”.

#### 2. Las fuentes personalizadas no cargan
- **File and location:** `src/index.css:3-19`
- **Problem:** los `@font-face` referencian `JetBrainsMono-VariableFont_wght.ttf` y `WorkSans-VariableFont_wght.ttf`; en `src/assets/fonts/` los archivos reales son `JetBrainsMono.ttf` y `WorkSans.ttf`.
- **Impact:** se renderizan fuentes de fallback, rompiendo la tipografía mono/sans de la referencia.
- **Recommendation:** corregir las rutas de ambos `@font-face` a los nombres reales de archivo.

#### 3. El fondo animado se posiciona respecto al documento y duplica altura mínima
- **File and location:** `src/sections/hero/HeroSections.tsx:21-36`
- **Problem:** la `<section>` carece de `relative` y su hijo de fondo es `absolute inset-0`; además section y div interno duplican `min-h-[calc(100dvh-80px)]` (`:23`, `:38`).
- **Impact:** el hero excede el alto del viewport y el fondo se ancla mal (el fondo se elimina por decisión).
- **Recommendation:** eliminar el bloque de fondo animado, dejar un único `min-h` y controlar la altura con el contenedor flex.

#### 4. Controles sin acción y accesibilidad incompleta
- **File and location:** `ButtonPrimary.tsx:8`, `SocialLinks.tsx:5-56`, `MobileMenu.tsx:36-123`, `Navbar.tsx:10-12`, `HeroSections.tsx:94-111`
- **Problem:**
  - “Ver proyectos” es un `<button>` sin `onClick` ni `href`.
  - “Un poco de lo que hago” no tiene handler (se elimina por decisión).
  - Los iconos sociales son `<a href="#">` con SVG `aria-hidden`, sin nombre accesible ni destino real.
  - El botón del menú móvil no tiene `aria-label`, `aria-expanded` ni `aria-controls`; el overlay no cierra con Escape, no gestiona foco ni scroll. Hay un `<button>` hijo directo de `<ul>` (`MobileMenu.tsx:97-119`) y un `console.log` residual (`:40`).
  - El logo está en `<h3>` antes del `<h1>`.
- **Impact:** CTAs principales sin comportamiento y barreras de teclado/lectores de pantalla.
- **Recommendation:** “Ver proyectos” como `<a href="#proyectos">`; `aria-label` y URLs reales en redes; logo con `<span>`/`<a>`; `aria-label`/`aria-expanded`, cierre con Escape y gestión de foco/scroll en menú móvil.

### Medium

#### 5. El hero no reproduce la composición de dos columnas
- **File and location:** `src/sections/hero/HeroSections.tsx:38-69`
- **Problem:** el contenido está apilado en una columna; saludo y rol comparten un único `<h1>` (`:46-50`); el párrafo usa `md:w-1/2` debajo del título; falta el bloque derecho con copy y CTAs; el titular usa `text-6xl font-medium` sin escala display ni `_` tipo cursor.
- **Impact:** se pierde la jerarquía visual de la referencia.
- **Recommendation:** grid mobile-first de una columna y dos columnas desde `lg`; separar el saludo del `h1`; titular `Frontend / Developer_` con escala responsiva; mover párrafo actual y botones a la columna derecha manteniendo los textos actuales.

#### 6. Header desalineado respecto a la referencia
- **File and location:** `src/components/navbar/Navbar.tsx:7-16`, `DesktopMenu.tsx:10-17`
- **Problem:** nav a ancho completo con `px-5`, sin contenedor centrado con `max-w`; el logo muestra `Leandro.Frontend` (decisión: `Leandro.dev`); los links no tienen color atenuado ni hover/foco; no existe el CTA “Hablemos ↗” de la referencia.
- **Impact:** logo y contenido del hero no comparten el mismo margen izquierdo; jerarquía visual más plana.
- **Recommendation:** contenedor `mx-auto max-w-*` compartido con el hero, logo `Leandro.dev` con `.dev` en lima, links con tokens (`text-muted-dark hover:text-dark-text`) y foco visible. No agregar CTA “Hablemos” si se mantiene el criterio de no sumar textos nuevos.

#### 7. Botones inconsistentes entre sí y con la referencia
- **File and location:** `src/components/ui/ButtonPrimary.tsx:8`, `ButtonSecondary.tsx:16-20`
- **Problem:** `ButtonPrimary` usa `py-3 px-10 rounded-xl` con márgenes `sm:my-5 sm:max-w-62.5`; `ButtonSecondary` usa `p-1 px-0.5 py-1`, `border-border` y el mismo `rounded-xl`; `ButtonSecondary` está acoplado a la descarga del CV y su interfaz se llama `ButtonPrimaryProps`; ninguno usa `focus-visible` con el token `--color-focus`.
- **Impact:** alturas y paddings distintos entre botones contiguos, borde poco sutil sobre charcoal y estilos fuera de tokens.
- **Recommendation:** unificar altura, padding, radio y tipografía; borde acorde al tema oscuro; desacoplar el destino del botón secundario; agregar anillo de foco con `focus-visible`.

#### 8. Responsive débil en hero, navbar y barra inferior
- **File and location:** `HeroSections.tsx:46, 72-113`, `SocialLinks.tsx:14,31,49`, `src/index.css:78-109`
- **Problem:** `h1` fijo en `text-6xl` sin breakpoints; barra inferior con varios bloques en fila `justify-between`; iconos sociales de 20px sin área táctil ampliada; overlay móvil con colores hardcodeados (`#171923`, `white`).
- **Impact:** riesgo de overflow en viewports angostos, targets táctiles pequeños e inconsistencias de color con el tema.
- **Recommendation:** escala responsiva del titular (`text-4xl sm:text-6xl lg:text-7xl`), reacomodar la barra inferior en móvil, ampliar el área táctil de los iconos (`p-2 -m-2`) y usar tokens `charcoal`/`dark-text`.

#### 9. Separador duplicado y elemento extra en la barra inferior
- **File and location:** `src/sections/hero/HeroSections.tsx:70-71, 93-113`
- **Problem:** se renderiza `<hr />` seguido de un div con `border-t`, generando doble línea; además está el botón “Un poco de lo que hago”, que no aparece en la referencia y no tiene acción.
- **Impact:** ruido visual y elemento que sugiere interacción inexistente (el botón se elimina por decisión confirmada).
- **Recommendation:** dejar un único separador sutil alineado al contenedor y quitar el botón, dejando ubicación a la izquierda y redes a la derecha.

### Low

#### 10. Idioma del documento incorrecto
- **File and location:** `index.html:2`
- **Problem:** `<html lang="en">` en un sitio en español; el `<title>` es el nombre completo.
- **Impact:** pronunciación incorrecta en lectores de pantalla y peor SEO.
- **Recommendation:** `lang="es"` y un título descriptivo.

#### 11. Código y estilos muertos en el área auditada
- **File and location:** `src/components/navbar/Navbar.css` (vacío), `src/index.css:111-118` (`.hero-background` sin uso), `src/App.tsx:9,17` (import comentado de `SkillsSections`), atributos `data-tsd-source` en `HeroSections.tsx`, `SocialLinks.tsx`, `ButtonPrimary.tsx`, `ButtonSecondary.tsx`, `MobileMenu.tsx`
- **Problem:** archivos/código no referenciados y metadatos de otra base de código.
- **Impact:** mantenimiento y confusión sobre qué estilos/componentes están activos.
- **Recommendation:** eliminar lo no usado y los atributos `data-tsd-source`.

#### 12. Texto de ubicación sin separador
- **File and location:** `src/sections/hero/HeroSections.tsx:90`
- **Problem:** muestra `Buenos Aires, Argentina UTC-3` frente a `Buenos Aires, Argentina · UTC-3` en la referencia.
- **Impact:** diferencia menor de fidelidad visual.
- **Recommendation:** evaluar agregar el separador `·` sin alterar el contenido del texto.

## Correctly implemented aspects
- Tokens de tema en `src/index.css` (`charcoal`, `lime`, `dark-text`, `muted-dark`, `focus`) alineados con la paleta de la captura.
- Badge “Disponible para nuevos desafíos” coherente con la referencia (mono + punto lima).
- Navbar `sticky` con fondo `charcoal` y borde inferior sutil.
- `FieldCanvas` (a eliminar) contempla `prefers-reduced-motion`, pausa por visibilidad y `aria-hidden`.
- Estructura semántica base `<nav>`, `<main>`, `<section>` e iconos sociales coincidentes con la captura.

## Conclusion and suggested next steps

Plan de implementación acordado (mobile first, textos actuales preservados):
1. Corregir las rutas de fuentes (`JetBrainsMono.ttf`, `WorkSans.ttf`).
2. Eliminar `src/components/FieldCanvas.tsx`, su configuración/uso en Hero y `.hero-background`; quitar el botón “Un poco de lo que hago”.
3. Agregar `id` + `scroll-mt` a las secciones y corregir “Sobre mí”; conectar “Ver proyectos” a `#proyectos`.
4. Header: contenedor centrado con `max-w`, logo `Leandro.dev` y links con hover/foco visible.
5. Hero: dos columnas desde `lg`, saludo separado y titular display `Frontend / Developer_`, barra inferior con un solo separador y redes a la derecha.
6. Unificar botones con tokens y foco visible; mejorar accesibilidad del menú móvil y links sociales.
7. `index.html` con `lang="es"`; validar con `npm run build` y `npm run lint`.

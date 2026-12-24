# Frontend audit — Sección de proyectos

![Referencia de la sección de proyectos](./assets/02-section-projects-reference.png)

## General summary

**Scope auditado:** `src/sections/projects/ProjectsSection.tsx`, `src/components/sections/proyect/ProjectGrid.tsx`, `src/components/sections/proyect/ProjectCard.tsx`, `src/data/projects.ts`, assets de proyectos y dependencias compartidas directamente involucradas: `src/components/ui/FilterButtons.tsx` (también usada en About Me), `src/components/sections/LabelSection.tsx`, `src/components/ui/buttonStyles.ts`, `ButtonPrimary.tsx`, `ButtonSecondary.tsx` y `src/data/skills.ts`.

**Dimensiones evaluadas:** Visual design (contra `02-section-projects-reference.png`), React, TypeScript, CSS/Tailwind, Accesibilidad, Responsive design, Rendimiento, Arquitectura y Best practices.

**Limitaciones:** se comparó la captura de referencia contra el código; no se ejecutó la app ni se capturó la UI renderizada. La referencia corresponde a un único viewport de escritorio (1573×705), por lo que el comportamiento móvil no se puede verificar visualmente contra ella.

**Decisiones y restricciones confirmadas:**

1. **Diseño de la captura:** el interior de la sección debe reproducir la composición de la referencia (cabecera, enlace “Explorar proyectos ↗”, filtros, tarjetas, proporciones de imagen y botón “Ver más proyectos”).
2. **Anchos y espacios actuales:** se conservan los anchos y espaciados con los que se viene trabajando. `ProjectsSection` mantiene sección full-width con `px-5 py-10`, borde inferior y sin agregar un `max-w` nuevo; la grilla mantiene `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` y `gap-5`; los filtros mantienen `py-3.75`.
3. **Comportamiento de paginación:** mostrar 3 proyectos inicialmente por pestaña; al pulsar “Ver más proyectos” mostrar 3 más hasta un máximo de 6 por pestaña; si todavía quedan más de 6, volver a mostrar el botón como enlace a otra página.
4. **Rutas:** por ahora el enlace a la página de todos los proyectos debe usar `href="#"`. La configuración de rutas con React Router y la página de listado completo se implementarán por separado.
5. **Reinicio al cambiar de pestaña:** al cambiar el filtro activo, la cantidad visible debe volver a 3.
6. **Componentes reutilizables:** evaluar y reutilizar `ButtonPrimary`, `ButtonSecondary` y `buttonStyles.ts` para “Explorar proyectos” y “Ver más proyectos”; si no alcanzan, crear un componente reutilizable en `src/components/ui/` en lugar de duplicar clases o markup. Cualquier cambio en botones compartidos debe preservar los usos actuales de Hero y Career Journey.

**Conteo:** 0 críticos · 5 altos · 4 medios · 4 bajos.

## Findings

### Critical

Ninguno.

### High

#### 1. La grilla renderiza todos los proyectos sin límite ni paginación progresiva
- **Priority:** High
- **File and location:** `src/components/sections/proyect/ProjectGrid.tsx:8-32`, `src/components/sections/proyect/ProjectCard.tsx:8-11`
- **Problem:** `filteredProjects` se pasa completo a `ProjectCard`. No existe estado de cantidad visible, no se limita a 3/6 proyectos por pestaña y no hay botón “Ver más proyectos”.
- **Impact:** se muestran los 15 proyectos de una sola vez y no se cumple el flujo solicitado (3 → 6 → enlace a otra página). Al filtrar por una tecnología también se muestran todos los resultados sin paginar.
- **Recommendation:** agregar un estado `visibleCount` inicializado en 3 y reiniciarlo al cambiar de pestaña (preferentemente en el handler de cambio, no con un `useEffect` derivado). Renderizar `filteredProjects.slice(0, visibleCount)`. Mostrar el botón solo si `filteredProjects.length > visibleCount`:
  - Si `visibleCount < 6`, renderizar un `<button type="button">` que aumente `visibleCount` en 3, sin superar el total ni 6.
  - Si `visibleCount >= 6` y `filteredProjects.length > 6`, renderizar un `<a href="#">Ver más proyectos</a>` provisional para la futura ruta.
  - Si ya no quedan más proyectos (por ejemplo, un filtro con 4 o 5 resultados tras cargar todos), no renderizar el botón.
  Estilo según la captura: botón centrado, borde sutil, chevron hacia abajo y contador opcional de proyectos restantes entre paréntesis, conservando el ancho actual de la sección. Implementarlo con un componente reutilizable que soporte `href` (enlace) u `onClick` (botón) y comparta estilos con los botones existentes.

#### 2. El botón “Ver más info” (ojo) no tiene ninguna acción
- **Priority:** High
- **File and location:** `src/components/sections/proyect/ProjectCard.tsx:26-45`
- **Problem:** es un `<button>` sin `onClick`, sin `href` y sin `type`. Solo tiene `title="Ver más info"`.
- **Impact:** todas las tarjetas muestran un control enfocable que no hace nada al pulsarlo o activarlo con teclado.
- **Recommendation:** conectarlo a la vista/modal de detalle si ya existe el destino, o eliminarlo/ocultarlo hasta implementar esa funcionalidad. Si se mantiene, agregar `type="button"` y nombre accesible.

#### 3. Tarjetas con enlaces de GitHub vacíos y enlaces externos sin `rel`
- **Priority:** High
- **File and location:** `src/components/sections/proyect/ProjectCard.tsx:46-67, 69-93`, `src/data/projects.ts:108,118,128,138,148,158,168`
- **Problem:** el icono de GitHub se renderiza siempre, incluso cuando `urlGitHub` es `""` (proyectos 6 a 12). El resultado es un `<a href="" target="_blank">` que reabre la página actual. Además, los enlaces con `target="_blank"` no incluyen `rel="noopener noreferrer"`.
- **Impact:** siete tarjetas tienen un enlace de repositorio roto y se abre una pestaña duplicada; comportamiento inesperado y poco confiable.
- **Recommendation:** renderizar el enlace de GitHub únicamente cuando `project.urlGitHub` no esté vacío, igual que ya se hace con `urlPageDemo`. Agregar `rel="noopener noreferrer"` a todos los `target="_blank"`.

#### 4. Acciones de tarjeta sin nombre accesible y con área táctil insuficiente
- **Priority:** High
- **File and location:** `src/components/sections/proyect/ProjectCard.tsx:26-93`
- **Problem:** los iconos de acción (ojo, GitHub, demo) dependen solo del atributo `title` como nombre, y los SVG miden `size-5` (20×20 px) sin padding que amplíe el área interactiva.
- **Impact:** lectores de pantalla pueden anunciar controles sin nombre claro; en móvil el área de toque es menor al mínimo recomendado (24×24 px como mínimo WCAG 2.2 AA, 44×44 px como buena práctica), dificultando la interacción.
- **Recommendation:** agregar `aria-label` descriptivo con el nombre del proyecto (por ejemplo, `Ver detalles de ${project.title}`, `Repositorio de ${project.title}`) y ampliar el área clicable con padding y compensación negativa (`p-2 -m-2` o similar), manteniendo el tamaño visual del icono.

#### 5. Cabecera y barra de filtros difieren de la referencia
- **Priority:** High
- **File and location:** `src/sections/projects/ProjectsSection.tsx:11-20`, `src/components/sections/LabelSection.tsx:22-28`, `src/components/ui/FilterButtons.tsx:22-64`
- **Problem:** la referencia muestra el label “01 / PROYECTOS SELECCIONADOS”, el título “Diseño convertido en código.”, sin subtítulo, y un enlace “Explorar proyectos ↗” alineado a la derecha. El código muestra “TRABAJOS SELECCIONADOS”, “Algunos de mis trabajos”, un subtítulo adicional y no tiene ese enlace. En los filtros, la referencia muestra “Magento 2” y píldoras más compactas; el código muestra “Magento” y usa iconos de `size-8` (32 px), haciendo las píldoras más altas. El label tampoco usa la tipografía monoespaciada que se observa en la referencia.
- **Impact:** la jerarquía y composición visual de la cabecera no reproducen el diseño de referencia; además el CTA “Explorar proyectos” no existe.
- **Recommendation:** adoptar la composición y los textos de la referencia manteniendo los anchos y espaciados actuales de la sección. Agregar a `LabelSection` un slot/acción opcional a la derecha (sin alterar el layout de las demás secciones) o componer la cabecera dentro de `ProjectsSection`. Usar un botón/enlace reutilizable para “Explorar proyectos ↗”. Para filtros, usar la variante `FilterOption` ya soportada (`{ id: "Magento", label: "Magento 2" }`) y evaluar un icono más compacto manteniendo el `py-3.75` y el `gap-2` actuales de la fila.

### Medium

#### 6. Filtros con HTML inválido y estado no expuesto a tecnologías asistivas
- **Priority:** Medium
- **File and location:** `src/components/ui/FilterButtons.tsx:22-64`, uso compartido en `src/sections/about-me/AboutMeSections.tsx:87-93`
- **Problem:** los botones no tienen `type="button"`, no exponen el estado activo con `aria-pressed` (solo se comunica por color) y no tienen estilo de foco visible con el token `focus`. Además, el botón contiene un `<p className="w-full">`, que no es contenido de fraseo válido dentro de `<button>` (`:63`).
- **Impact:** usuarios de teclado y lectores de pantalla no identifican claramente qué filtro está activo; el HTML inválido puede generar comportamientos inconsistentes. El problema afecta también a About Me por ser un componente compartido.
- **Recommendation:** usar `<span>` en lugar de `<p>`, agregar `type="button"`, `aria-pressed={activeFilter === id}`, un contenedor con `role="group"` y `aria-label` configurable por prop (por ejemplo, “Filtrar proyectos por tecnología” en Proyectos), y aplicar `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus` como ya se hace en los botones principales.

#### 7. Estructura semántica de las tarjetas mejorable
- **Priority:** Medium
- **File and location:** `src/components/sections/proyect/ProjectCard.tsx:12-120`
- **Problem:** cada proyecto es un `<div>` genérico, el título es un `<p className="text-2xl font-bold">` en lugar de un heading, y la lista completa se renderiza sin `<ul>`/`<li>` ni `<article>`. En las etiquetas de tecnología, la imagen lleva `alt={skill?.name}` mientras el nombre del skill se repite como texto al lado (`:108-116`).
- **Impact:** la estructura no representa una colección de artículos ni permite navegar por títulos de proyecto con lectores de pantalla; las etiquetas pueden anunciarse duplicadas (“React React”).
- **Recommendation:** renderizar la grilla como `<ul>` con `<li>` o cada tarjeta como `<article>`, usar `<h3>` para el título (el `LabelSection` ya provee el `<h2>` de sección) y `alt=""`/`aria-hidden="true"` en los iconos de las etiquetas cuyo nombre ya está en texto.

#### 8. URLs de demo incorrectas en los datos de proyectos
- **Priority:** Medium
- **File and location:** `src/data/projects.ts:149,159`
- **Problem:** “Sole Perú” y “S-Collection Perú” tienen `urlPageDemo: "https://www.kosiuko.com/"`, un enlace copiado de otro proyecto.
- **Impact:** los botones de demo llevan a un sitio equivocado, lo que afecta la credibilidad del portfolio y la utilidad del enlace.
- **Recommendation:** corregir ambas URLs con los dominios reales de cada proyecto o dejar `urlPageDemo: ""` si no existe demo pública (así el icono de demo no se renderiza).

#### 9. Relación de aspecto de las imágenes distinta a la referencia
- **Priority:** Medium
- **File and location:** `src/components/sections/proyect/ProjectCard.tsx:16-22`, `src/assets/projects/*` (todas 1440×1008, proporción 10:7)
- **Problem:** en la referencia las miniaturas se ven más apaisadas (aproximadamente 16:10); las imágenes actuales son 10:7 y la tarjeta no define un `aspect-ratio`, por lo que las filas quedan más altas que en el diseño de referencia.
- **Impact:** diferencia visual de proporciones y densidad respecto del diseño que se quiere reproducir.
- **Recommendation:** definir un contenedor con `aspect-[16/10]` (o proporción equivalente a la captura) y `object-cover` para recortar las capturas de forma uniforme, conservando los anchos de columna y el `gap-5` actuales. Evaluar `object-top` si conviene priorizar la parte superior de las capturas.

### Low

#### 10. Código residual y debug en el área auditada
- **Priority:** Low
- **File and location:** `src/components/ui/FilterButtons.tsx:24`, `src/components/sections/proyect/ProjectCard.tsx:40,62,86`, `src/sections/projects/ProjectsSection.tsx:9`
- **Problem:** `console.log({ filters })` se ejecuta dentro del `map`, una vez por cada filtro y en cada render. Los atributos `data-tsd-source` son metadatos heredados de otra base de código. La sección repite `border` y `border-b` y conserva la clase `proyects` sin estilos asociados (compartida con About Me).
- **Impact:** ruido en consola, código y metadatos sin propósito que confunden el mantenimiento.
- **Recommendation:** eliminar el `console.log` y los `data-tsd-source`; simplificar las clases de borde si no se necesita borde en los cuatro lados, verificando también `AboutMeSections.tsx:30`.

#### 11. Errores tipográficos y textos duplicados en los datos
- **Priority:** Low
- **File and location:** `src/data/projects.ts:52,61-62,194-196`
- **Problem:** “Task Manger” (debería ser “Task Manager”), “Shoppind Cart” (“Shopping Cart”), el subtítulo de Shopping Cart repite “Aplicación de gestión de tareas.”, “Philips Morris” y “entrabas” (“entradas”).
- **Impact:** errores visibles en las tarjetas que restan prolijidad al portfolio.
- **Recommendation:** corregir títulos, subtítulos y copys; agregar un subtítulo propio para Shopping Cart.

#### 12. Nomenclatura y tipado perfectibles en el componente de tarjetas
- **Priority:** Low
- **File and location:** `src/components/sections/proyect/ProjectCard.tsx:4,8,105`, `src/components/ui/FilterButtons.tsx:32`
- **Problem:** `ProjectCard` en realidad renderiza una lista completa de tarjetas; la interfaz se llama `ProyectCardProps` (mezcla de idioma/error tipográfico). En las etiquetas, `key={skill?.id}` puede quedar `undefined` si una tecnología no existe en `skills` —dejando además una etiqueta vacía—. En `FilterButtons`, `onChange(id as T)` fuerza un cast innecesario.
- **Impact:** menor claridad para mantener el componente y posible key inválida si los datos crecen o se desincronizan.
- **Recommendation:** separar o renombrar a `ProjectList`/`ProjectCard` según responsabilidad, corregir el nombre de la interfaz, usar un fallback estable en la key (`skill?.id ?? technologie`) y eliminar el cast si TypeScript ya infiere `T`.

#### 13. Fila de título sin separación ni protección en viewports angostos
- **Priority:** Low
- **File and location:** `src/components/sections/proyect/ProjectCard.tsx:23-25`
- **Problem:** la fila `flex justify-between` no tiene `gap` entre el título y los iconos, ni `min-w-0`/`shrink-0` para distribuir el espacio. Con títulos largos como “FastAPI - Autores, libros y editoriales” en móvil, el texto y las acciones quedan comprimidos.
- **Impact:** menor legibilidad y riesgo de una fila visualmente apretada en pantallas pequeñas.
- **Recommendation:** agregar `gap-3`, `min-w-0` al título y `shrink-0` al bloque de acciones, permitiendo que las acciones se mantengan alineadas sin invadir el texto.

## Correctly implemented aspects

- La sección conserva los espacios y el tratamiento de borde coherentes con las demás secciones (`px-5 py-10`, `border-border/50`, `scroll-mt-20`).
- La grilla es responsive con 1/2/3 columnas (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`) y `gap-5`.
- El filtrado por tecnología funciona y está tipado a partir de `SkillName` y `filters`; los filtros se derivan de datos estáticos.
- Las tarjetas usan tokens de tema (`border-border`, `text-secondary-text`, `hover:text-lime`) y efecto hover de zoom y de iconos consistente con el resto del sitio.
- Los assets de proyectos tienen dimensiones uniformes (1440×1008), evitando alturas dispares entre tarjetas.
- Existe una base de estilos reutilizable en `src/components/ui/buttonStyles.ts` (`buttonBase`, temas y estado deshabilitado) con foco visible mediante el token `focus`, reutilizable para los nuevos botones.
- La estructura base de la sección (`<section id="proyectos">`, `LabelSection` con `<h2>`) es correcta y reutiliza componentes existentes.
- No se detectan problemas de rendimiento relevantes: el volumen de datos es bajo y el recálculo de `skillImages`/`filteredProjects` no tiene impacto medible.

## Conclusion and suggested next steps

Este documento deja fijados los criterios de auditoría para la futura spec. Pasos sugeridos para la implementación:

1. **Botones reutilizables:** revisar `ButtonPrimary`, `ButtonSecondary` y `buttonStyles.ts`; definir una variante reutilizable acorde a la captura que soporte `href` u `onClick`, icono configurable (chevron hacia abajo para “Ver más proyectos”, `arrow-up-right` para “Explorar proyectos”) y contador opcional, sin alterar los usos actuales de Hero y Career Journey.
2. **Paginación en `ProjectGrid`:** estado `visibleCount` en 3, reset al cambiar de pestaña, corte con `slice`, botón para cargar 3 más hasta 6 y enlace `href="#"` cuando haya más de 6.
3. **Cabecera y filtros según captura:** actualizar textos, label monoespaciado, CTA “Explorar proyectos ↗”, etiqueta “Magento 2” y tamaño de iconos de filtros, preservando los anchos, paddings y gaps actuales.
4. **Tarjetas:** retirar o conectar el botón de ojo, renderizar condicionalmente GitHub/demo solo con URL válida, agregar `rel="noopener noreferrer"`, `aria-label` y áreas táctiles ampliadas; mejorar semántica (`article`/`ul`/`h3`) y aplicar proporción de imagen acorde a la captura.
5. **Accesibilidad de filtros:** corregir `FilterButtons` (`aria-pressed`, `type="button"`, `<span>`, foco visible y `aria-label` configurable) teniendo en cuenta su uso compartido en About Me.
6. **Datos y limpieza:** corregir URLs de demo y textos, eliminar `console.log`/`data-tsd-source` y ajustar nomenclatura/tipado.
7. **Validación:** ejecutar `npm run lint` y `npm run build` al finalizar la implementación.

# Frontend audit — Sección «Experiencia laboral» y bloque de certificaciones

![Referencia de la sección de experiencia y formación continua](./assets/04-section-experience-reference.png)

## General summary

**Scope auditado:** `src/sections/career-journey/CareerJourneySection.tsx`, `WorkExperienceItem.tsx` y `CareerJourneySection.css`; `src/sections/certifications/CertificationsSection.tsx` y `CertificationsItem.tsx`; datos en `src/data/experiences.ts`, `src/data/certification.ts` y `src/data/contact.ts`; composición en `src/App.tsx`; dependencias compartidas directamente involucradas: `LabelSection.tsx`, `ButtonSecondary.tsx`, `ActionButton.tsx`, `buttonStyles.ts` e `index.css`.

Se incluyó el bloque de certificaciones porque la imagen de referencia muestra ambos bloques unidos («03 / Experiencia» y «04 / Formación continua») y la instrucción explícita de omitir el botón «Ver certificado» afecta a `CertificationsItem`.

**Dimensiones evaluadas:** React, TypeScript, CSS/Tailwind, Accesibilidad, Rendimiento, Responsive design, Arquitectura, Best practices y Visual design.

**Limitaciones:** la comparación visual se basa en la imagen de referencia (un único viewport de escritorio, 1435×660) y en la lectura del código; no se ejecutó la aplicación ni se capturó la UI renderizada. El comportamiento en móvil y tablet se deduce de las clases y media queries, no de una observación visual directa.

**Restricción confirmada:** el botón «Ver certificado» debe omitirse.

**Conteo:** 0 críticos · 2 altos · 6 medios · 2 bajos.

**Evaluación general:** la base estática es sencilla y correcta (datos tipados, listas semánticas, componentes reutilizables), pero la composición actual está lejos de la referencia: las dos secciones no comparten banda de dos columnas, el timeline tiene detalles visuales que rompen la lectura continua, las certificaciones renderizan controles deshabilitados que se pidió omitir y hay un problema de contraste en los labels.

---

## Findings

### Critical

Ninguno.

### High

#### 1. La composición general no reproduce la banda de dos columnas de la referencia
- **Priority:** High
- **File and location:** `src/App.tsx:17-18`, `src/sections/career-journey/CareerJourneySection.tsx:10-63`, `src/sections/certifications/CertificationsSection.tsx:5-30`, `src/sections/certifications/CertificationsItem.tsx:13`
- **Problem:** la referencia organiza «03 / Experiencia» y «04 / Formación continua» en una misma banda horizontal de dos columnas: a la izquierda el encabezado y el timeline; a la derecha el encabezado y una grilla de certificados de dos columnas. En el código, `CareerJourneySection` es una banda completa dividida en información + CV a la izquierda y timeline a la derecha (con fondo `bg-soft-background`), y `CertificationsSection` es otra sección full-width posterior con una grilla que llega a `xl:grid-cols-4` (`CertificationsSection.tsx:20`). El timeline no queda debajo de su encabezado.
- **Impact:** cambian por completo jerarquía, alineación, proporciones y densidad respecto del diseño pedido; experiencia y certificaciones no se perciben como un bloque conjunto y el timeline queda visualmente separado de su título.
- **Recommendation:** reorganizar la composición en un contenedor común de dos columnas en escritorio (por ejemplo, un grid con dos bloques alineados arriba: encabezado + timeline + enlace a la izquierda; encabezado + grilla de 2 columnas + enlace a la derecha), apilando en pantallas menores. Revisar si el `bg-soft-background` del listado debe desaparecer para que ambas columnas compartan el fondo de la referencia. La referencia es solo de escritorio, así que el comportamiento en móvil debe definirse y verificarse explícitamente.

#### 2. Los labels de sección sobre fondo claro no cumplen contraste AA
- **Priority:** High
- **File and location:** `src/sections/career-journey/CareerJourneySection.tsx:16,18`, `src/sections/certifications/CertificationsSection.tsx:12,14`, `src/components/sections/LabelSection.tsx:24-26`, `src/index.css:42-43`
- **Problem:** ambos labels pasan `labelSectionColor="text-muted-dark"` para el texto del número/etiqueta (`03 / EL CAMINO RECORRIDO`, `04 / CERTIFICADOS Y CURSOS`), que se renderiza en `font-mono text-xs` sobre fondos claros. El token `--color-muted-dark` es `oklch(0.69 0.008 120)` (`#9a9c97`) y su propio comentario indica que está pensado para «etiquetas en zonas oscuras». El contraste resultante es aproximadamente **2,6–2,8:1**, por debajo del mínimo WCAG AA de 4,5:1 para texto normal.
- **Impact:** usuarios con baja visión o condiciones de contraste reducido tienen dificultad para leer los rótulos de sección; es una no conformidad de accesibilidad y además se aleja de la referencia, donde el label se ve oscuro y legible.
- **Recommendation:** usar `text-secondary-text` (`oklch(0.48 0.008 140)`, contraste ~6,2:1 sobre fondo claro) o crear un token específico para texto atenuado sobre fondos claros y aplicarlo en los consumidores de `LabelSection` sobre fondo claro. No usar `text-muted-dark` en superficies claras.

---

### Medium

#### 3. Timeline con línea discontinua, dots lime y fechas que no reproducen la referencia
- **Priority:** Medium
- **File and location:** `src/sections/career-journey/CareerJourneySection.css:1-7,15-41,49-53`, `src/sections/career-journey/WorkExperienceItem.tsx:10-18`
- **Problem:**
  - La línea vertical vive dentro de cada `article` (`.line` con `flex-grow: 1`) y la lista separa los ítems con `gap: 2.5rem` (`CareerJourneySection.css:4`). Resultado: la línea se corta en cada hueco entre experiencias en lugar de ser continua como en la referencia.
  - Todos los ítems renderizan `className="dot active"` (`WorkExperienceItem.tsx:11`), y `.dot.active` pinta el punto con verde lima `#a3e635` (`CareerJourneySection.css:31-34`). En la referencia los puntos son oscuros/sólidos y no existe una distinción de «activo» para experiencias pasadas.
  - `.date` usa `font-size: 0.85rem` y color `#666` heredando Work Sans (`CareerJourneySection.css:49-53`); la referencia muestra las fechas en tipografía monoespaciada, con separador de rango `—` en lugar del guion `-` actual.
- **Impact:** el timeline se ve fragmentado y con un acento visual no buscado; la jerarquía fecha/rol/empresa y la tipografía no coinciden con la referencia.
- **Recommendation:** dibujar una línea vertical continua a nivel de la lista (pseudo-elemento o contenedor con línea absoluta) y posicionar los dots encima, o eliminar el `gap` externo y usar padding interno de cada ítem para que la línea atraviese los espacios. Usar puntos oscuros sólidos; si se quiere distinguir el rol actual, hacerlo con un dato real y no con `.active` hardcodeado en todos los ítems. Estilar fechas con `font-mono text-xs text-secondary-text` y renderizar el separador `—`.

#### 4. Faltan los CTA finales «Ver trayectoria completa ↗» y «Ver los 8 cursos y certificados ↗»
- **Priority:** Medium
- **File and location:** `src/sections/career-journey/CareerJourneySection.tsx:20-30,31-47`, `src/sections/certifications/CertificationsSection.tsx:20-27`
- **Problem:** la referencia termina la columna de experiencia con el enlace «Ver trayectoria completa ↗» y la de certificaciones con «Ver los 8 cursos y certificados ↗». El código no tiene ningún equivalente: en experiencia muestra «Descargar CV», un párrafo introductorio y el bloque de experiencias adicionales, y en certificaciones la sección termina en la grilla.
- **Impact:** faltan los CTA que cierran visualmente ambas columnas y que dan continuidad a más contenido; la composición queda incompleta frente a la referencia.
- **Recommendation:** reutilizar `ActionButton` con `variant="ghost"`, `icon="arrow-up-right"` y un `href` provisional `#` hasta definir las rutas o páginas (mismo patrón ya usado en Proyectos y About Me). Confirmar si «Descargar CV» debe reemplazarse por «Ver trayectoria completa», mantenerse como acción secundaria o descargarse desde la futura página de trayectoria; no asumir que el destino es el PDF sin decidirlo.

#### 5. «Ver certificado» se renderiza deshabilitado en las 8 certificaciones y debe omitirse
- **Priority:** Medium
- **File and location:** `src/sections/certifications/CertificationsItem.tsx:22-31`, `src/data/certification.ts:10-69`, `src/sections/certifications/CertificationsSection.tsx:20`
- **Problem:** todos los certificados tienen `certificateUrl: null`, por lo que `ButtonSecondary` renderiza un `<span aria-disabled="true">` con «Ver certificado» en cada uno de los 8 ítems. La referencia no muestra el botón y el usuario pidió explícitamente omitirlo. Además, el wrapper `.action` coloca año y botón en una columna lateral, cuando en la referencia el año va alineado a la derecha en la fila del título y la institución debajo.
- **Impact:** se muestran 8 controles deshabilitados que no hacen nada, añaden ruido visual y ocupan espacio; el ítem no reproduce la estructura de dos líneas de la referencia.
- **Recommendation:** eliminar el bloque del botón y la rama deshabilitada de `CertificationsItem`, junto con los imports y props que queden sin uso. Reestructurar el ítem para que título y año compartan la primera fila (`flex justify-between`) y la institución quede debajo. Si en el futuro se agregan URLs reales, renderizar el enlace solo de forma condicional cuando `certificateUrl` exista.

#### 6. Metadatos de certificación: separador colgante y clase de color inválida
- **Priority:** Medium
- **File and location:** `src/sections/certifications/CertificationsItem.tsx:18-20`, `src/data/certification.ts:27-68`
- **Problem:**
  - El texto se construye como `{certification.institution} · {certification.instructor}` sin comprobar si `instructor` existe. En los 6 certificados sin instructor (SQL, JavaScript, Desarrollo Web, UX/UI, Full Stack Developer y Diseño y Maquetado Web & Mobile) se renderiza un separador colgante: por ejemplo `Coderhouse · `.
  - La clase `color-muted-dark` no es una utilidad válida de Tailwind (probablemente se quiso escribir `text-muted-dark` o `text-secondary-text`), por lo que no aplica ningún color y la institución no queda atenuada respecto del título.
- **Impact:** ruido tipográfico visible en la mayoría de los ítems y pérdida de jerarquía visual; el estilo de la institución depende del color heredado.
- **Recommendation:** construir el texto condicionalmente (`instructor ? \`${institution} · ${instructor}\` : institution` o un array con `filter(Boolean).join(" · ")`). Reemplazar `color-muted-dark` por una clase válida como `text-secondary-text` (que además cumple contraste) y no `text-muted-dark` sobre fondo claro.

#### 7. Textos y datos de experiencia/certificaciones no coinciden con la referencia
- **Priority:** Medium
- **File and location:** `src/sections/career-journey/CareerJourneySection.tsx:13-19`, `src/sections/career-journey/WorkExperienceItem.tsx:16-22`, `src/data/experiences.ts:5,20-21,56,62-64`, `src/sections/certifications/CertificationsSection.tsx:9-18`, `src/data/certification.ts:13,22,50`
- **Problem:** hay diferencias concretas de copy y datos respecto de la imagen:
  - Label `"MI CAMINO RECORRIDO"` vs. `"EL CAMINO RECORRIDO"` y título `"Experiencia laboral."` vs. `"Experiencia."`.
  - La segunda experiencia de Leo Burnett figura como `"Desarrollador Frontend"`; la referencia muestra `"Desarrollador Frontend (freelance)"`. El dato `employmentType: "Freelance"` existe en `experiences.ts:57` pero no se renderiza.
  - El tercer rol tiene copy distinto al de la referencia en los bullets (por ejemplo, `"Maquetado de sitios web para marcas como Mercedes-Benz, Philip Morris y Nivea."` frente a `"Maquetado de sitios para Mercedes-Benz, Philip Morris y Nivea."`).
  - El bloque de certificaciones usa el título `"Formación y desarrollo profesional."` más un subtítulo; la referencia muestra `"Formación continua."` sin subtítulo.
  - Diferencias de títulos/instituciones: `"React JS"` vs. `"React / TypeScript"`, `"UX/UI"` vs. `"Diseño UX/UI"` y `"Devtalles"` vs. `"devTalles"`.
- **Impact:** el contenido visible no coincide con el diseño ni con la información que se espera mostrar; en particular se pierde la condición de freelance en el rol.
- **Recommendation:** confirmar la referencia como fuente de verdad de copy y actualizar los textos/datos en los archivos de datos y secciones correspondientes. Para `(freelance)`, renderizarlo de forma dirigida por datos a partir de `employmentType` en lugar de hardcodear el string en un solo rol. Validar con el usuario si las diferencias de redacción de bullets son correcciones intencionales antes de cambiarlas.

#### 8. Las experiencias adicionales desaparecen por completo en móvil
- **Priority:** Medium
- **File and location:** `src/sections/career-journey/CareerJourneySection.tsx:31-47` (`hidden md:block` en la línea 31)
- **Problem:** el bloque «Otras experiencias adicionales», que lista 4 de las 7 experiencias de `experiencesList` (OCASA, Gráfica Villagra, UNLP y Cencosud), tiene `hidden md:block`. Por debajo de 768 px no se renderiza ni existe una alternativa para acceder a ese contenido.
- **Impact:** los usuarios móviles pierden el 57% de las experiencias listadas frente a escritorio; no hay paridad de contenido entre breakpoints.
- **Recommendation:** decidir el tratamiento en todos los tamaños: si las experiencias adicionales se conservan, integrarlas en un bloque responsive visible o plegable; si la referencia implica que solo se muestren las tres principales y el resto viva en «Ver trayectoria completa», eliminarlas de esta sección también en escritorio y enlazar a la página/ruta correspondiente. Evitar que la única diferencia sea ocultarlas con CSS.

---

### Low

#### 9. CSS global con selectores genéricos, colores hardcodeados y clase muerta
- **Priority:** Low
- **File and location:** `src/sections/career-journey/CareerJourneySection.css:1-73`, `src/sections/career-journey/CareerJourneySection.tsx:51`, `src/sections/certifications/CertificationsItem.tsx:13,23`
- **Problem:** `CareerJourneySection.css` define selectores globales muy genéricos (`.date`, `.title`, `.company`, `.text`, `.line`, `.dot`) sin acotarlos a la sección. En concreto, `.date` también aplica al `<div className="date">` de `CertificationsItem.tsx:23`, heredando `font-size`, `color: #666` y `margin-bottom: 0.75rem` desde un CSS de otra sección. Además usa colores hex hardcodeados (`#1a1a1a`, `#555`, `#a3e635`, `#d4d4d4`, `#666`, `#111`, `#444`) y `border-[#ccc]` en certificaciones en lugar de tokens del tema. La clase `development` en `CareerJourneySection.tsx:51` no tiene ninguna regla CSS asociada.
- **Impact:** cambios o eliminación de una sección pueden alterar silenciosamente otra; los ajustes de tema no se propagan y la auditoría de contraste se vuelve más difícil. Es deuda técnica que favorece la deriva visual.
- **Recommendation:** migrar los estilos del timeline a utilidades Tailwind con tokens (`text-primary-text`, `text-secondary-text`, `border-border`, `bg-lime` si correspondiera) o, como mínimo, acotar todos los selectores bajo `.journey` y renombrarlos con prefijo (`journey-date`, etc.). Reemplazar `border-[#ccc]` por `border-border` y eliminar la clase `development` si no se usa. Al reestructurar `CertificationsItem`, quitar la dependencia accidental de `.date`.

#### 10. Semántica y accesibilidad menor en timeline y certificaciones
- **Priority:** Low
- **File and location:** `src/sections/career-journey/WorkExperienceItem.tsx:9-27`, `src/sections/certifications/CertificationsSection.tsx:20-27`, `src/sections/certifications/CertificationsItem.tsx:13`
- **Problem:** los spans decorativos del timeline (`.dot` y `.line`) no tienen `aria-hidden="true"`. La grilla de certificaciones se compone de `<div>` sin semántica de lista, y los títulos de cada certificado son `<p><strong>` en lugar de elementos de encabezado o ítems de lista. Las fechas son spans de texto sin `<time>` ni `dateTime` normalizado.
- **Impact:** impacto bajo en lectores de pantalla (los spans vacíos suelen ignorarse y la sección sigue siendo legible), pero se pierde estructura útil para navegación por listas/encabezados y para interpretar fechas.
- **Recommendation:** agregar `aria-hidden="true"` al contenedor del marcador visual del timeline. Renderizar las certificaciones como `<ul>`/`<li>` o `<article>` con título jerárquico adecuado según el documento, y evaluar `<time>` cuando se normalicen las fechas. No es bloqueante para la iteración visual.

---

## Correctly implemented aspects

- `CareerJourneySection` tiene `id="experiencia"` y `scroll-mt-20`, coherente con la navegación por anclas existente.
- La jerarquía de encabezados de experiencia es correcta: `LabelSection` aporta el `<h2>` y cada rol usa `<h3>` (`WorkExperienceItem.tsx:20`); las descripciones se renderizan como lista semántica `<ul><li>`.
- Los datos están centralizados y tipados en `src/data/experiences.ts` y `src/data/certification.ts`, con uniones literales para `category` y sin usos de `any` en el scope.
- `ButtonSecondary` ya gestiona `focus-visible`, descarga con `download` y enlaces externos con `rel="noopener noreferrer"`; `ActionButton` ya ofrece la variante `ghost` con icono `arrow-up-right`, reutilizable para los enlaces de la referencia.
- La sección no tiene estado ni efectos innecesarios; el renderizado es estático y no hay cálculos costosos ni activos pesados que justifiquen optimizaciones de rendimiento.
- Existen los tokens y fuentes necesarios (`--color-secondary-text`, `--color-border`, JetBrains Mono y Work Sans) para alinear el timeline, labels y bordes con el sistema visual del proyecto.
- La grilla de certificaciones ya contempla breakpoints progresivos y los datos contienen los 8 cursos que coinciden con el texto «Ver los 8 cursos y certificados» de la referencia.

---

## Conclusion and suggested next steps

La sección funciona a nivel estático y reutiliza bien los datos y componentes compartidos, pero necesita una reestructuración visual para acercarse a la referencia: unificar experiencia y formación continua en una banda de dos columnas, limpiar el timeline y las tarjetas de certificación, y corregir el contraste de los labels.

Orden sugerido antes de implementar una spec:

1. **Definir decisiones de producto:** confirmar si experiencia y certificaciones pasan a un bloque conjunto, qué ocurre con el párrafo introductorio, «Descargar CV» y las experiencias adicionales, y cuáles serán los destinos provisionales de «Ver trayectoria completa» y «Ver los 8 cursos y certificados».
2. **Recomponer el layout** según la banda de dos columnas de la referencia, manteniendo componentes y datos separados si conviene, y definir el apilado responsive.
3. **Corregir accesibilidad y metadatos:** contraste de labels, clase `color-muted-dark` inválida y separador condicional de instructor.
4. **Omitir «Ver certificado»** y reestructurar el ítem de certificación en dos filas título/año e institución.
5. **Refinar el timeline:** línea continua, dots oscuros, fechas monoespaciadas y reemplazo de colores hardcodeados por tokens.
6. **Resolver el contenido móvil** de las experiencias adicionales y validar la composición en 320, 375, 768, 1024, 1280 y 1440 px.
7. **Validar al implementar:** `npm run lint` y `npm run build`, además de revisión manual en navegador contra la referencia.

Este informe no modifica archivos de aplicación ni implementa los cambios; queda como base para una futura especificación de implementación.

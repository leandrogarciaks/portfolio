# SPEC 04 — Mejoras de la sección de experiencia y certificaciones

> **Estado:** Aprobado
> **Depende de:** SPEC 02, SPEC 03
> **Fecha:** 2026-12-25
> **Objetivo:** Alinear la sección de experiencia y el bloque de certificaciones con la referencia visual mediante una banda única de dos columnas con un solo label, timeline continuo y certificaciones en dos filas, corrigiendo contraste, semántica y deuda CSS, y agregando el CTA «Descargar CV» al pie derecho de la banda, sin agregar otros CTAs ni URLs de certificado.

## Por qué existe esta especificación

La auditoría `specs/audits/04-section-experience-audit.md` detectó que Experience y Certifications no comparten la banda de dos columnas de la referencia, que el timeline tiene una línea discontinua y dots lima, que el label sobre fondo claro no cumple contraste AA, que «Ver certificado» se renderiza deshabilitado en los 8 certificados y que el CSS de la sección usa selectores globales y colores hardcodeados.

Esta spec fija cómo resolver esos puntos con una banda única para escritorio, un solo label de experiencia, la omisión de los botones que el usuario decidió no incluir y la reubicación del CTA «Descargar CV» al pie inferior derecho de la banda. También define el tratamiento de los datos y de la semántica para que la próxima implementación no improvise decisiones de producto.

## Alcance

**Dentro:**

- Unificar `CareerJourneySection` y el bloque de certificaciones en un único `<section id="experiencia">` con `scroll-mt-20`, `app-container` y un grid de dos columnas desde `lg` (1024 px); por debajo de `lg`, las columnas se apilan en orden Experiencia → Formación continua.
- Eliminar el fondo `bg-soft-background` de la mitad del timeline para que toda la banda comparta el fondo claro, y no agregar `border-b`.
- Mantener un único `LabelSection` en la banda: el de experiencia, con `numberSection="03"`, `labelSection="EL CAMINO RECORRIDO"`, `labelColor="text-primary-text"`, `labelSectionColor="text-secondary-text"` y título `Experiencia.`.
- Eliminar el `LabelSection` de certificaciones; desaparecen el label `04 / CERTIFICADOS Y CURSOS`, su número y su subtítulo.
- Conservar en la columna derecha solo el título `Formación continua.` como `<h2 className="text-3xl">`, alineado verticalmente con `Experiencia.` en escritorio, seguido de la grilla de certificaciones.
- Eliminar de la sección el párrafo introductorio «Cada equipo me dejó una herramienta nueva; cada proyecto, un problema real que resolver.» y el bloque «Otras experiencias adicionales»; el botón «Descargar CV» se reubica al pie inferior derecho de la banda.
- Agregar debajo del grid de la banda un contenedor `mt-8 flex justify-end` con `ButtonSecondary` (`textBoton="Descargar CV"`, `href={cvDownload.href}`, `download={cvDownload.downloadName}`, `theme="light"`), visible en todos los breakpoints; en móvil conserva el ancho completo de `buttonBase` y desde `sm` queda alineado a la derecha.
- No agregar los CTA «Ver trayectoria completa ↗» ni «Ver los 8 cursos y certificados ↗».
- Renderizar únicamente los 3 roles con `category: "development"`; los 4 registros con `category: "additional"` se conservan en `src/data/experiences.ts` sin renderizarse en esta sección.
- Mostrar en el rol de Leo Burnett con `employmentType: "Freelance"` el texto `Desarrollador Frontend (freelance)`, derivado del dato y no hardcodeado.
- Actualizar los tres bullets del tercer rol (`id: 3`) a: «Maquetado de sitios para Mercedes-Benz, Philip Morris y Nivea.», «Piezas digitales, animaciones y newsletters.» y «Trabajo en equipo con diseño y desarrollo.».
- Cambiar títulos e institución de certificaciones: `React JS` → `React / TypeScript`, `UX/UI` → `Diseño UX/UI` y `Devtalles` → `devTalles`.
- Omitir por completo el botón «Ver certificado» y eliminar la rama deshabilitada de `CertificationsItem`, junto con el import de `ButtonSecondary`.
- Eliminar `certificateUrl` de la interfaz `Certification` y de los 8 registros de `src/data/certification.ts`; no se muestran URLs de certificado.
- Reestructurar cada certificación en dos filas: título y año en la primera fila con el año alineado a la derecha; institución e instructor en la segunda, usando `[institution, instructor].filter(Boolean).join(" · ")` para evitar separadores colgantes.
- Reemplazar la clase inválida `color-muted-dark` por `text-secondary-text` y `border-[#ccc]` por `border-border`.
- Renderizar las certificaciones como lista semántica `<ul>`/`<li>`, con el título de cada certificado como `<h3>`.
- Migrar todos los estilos de `src/sections/career-journey/CareerJourneySection.css` a utilidades Tailwind con tokens del tema; eliminar el archivo CSS, el import y la clase muerta `development`.
- Dibujar una línea vertical continua a nivel de la lista del timeline con dots oscuros sólidos, sin `.active` ni verde lima.
- Mostrar las fechas del timeline con `font-mono text-xs text-secondary-text` y separador `—` (`Abr. 2022 — Sep. 2026`).
- Agregar `aria-hidden="true"` a los marcadores decorativos del timeline y renderizar cada experiencia como `<article>` con `<h3>` y lista semántica de bullets.
- Corregir `labelSectionColor` a `text-secondary-text` en los consumidores de `LabelSection` sobre fondo claro: `CareerJourneySection`, `CertificationsSection`, `ProjectsSection` y `AboutMeSections`; el Footer conserva `text-muted-dark` porque está sobre `bg-charcoal`.
- Mantener las carpetas actuales: `CareerJourneySection.tsx` queda como el único `<section>` de la banda y `CertificationsSection.tsx` se convierte en `CertificationsColumn.tsx`; quitar `<CertificationsSection />` de `App.tsx`.
- Mantener `id="experiencia"`, `scroll-mt-20` y los anclajes de navegación sin cambios.
- Verificar con `npm run lint`, `npm run build` y revisión manual en navegador en 320, 375, 768, 1024, 1280 y 1440 px.

**Fuera de alcance (para especificaciones futuras):**

- Configurar React Router, crear páginas de trayectoria o certificados o definir destinos reales para enlaces.
- Agregar los CTA «Ver trayectoria completa ↗» y «Ver los 8 cursos y certificados ↗», o cualquier otro CTA al pie de la banda distinto de «Descargar CV».
- Restaurar el botón «Ver certificado» o agregar enlaces externos a certificados.
- Volver a introducir `certificateUrl` o un modelo de URLs de certificado.
- Mostrar las experiencias adicionales en esta sección o crear la página de trayectoria completa.
- Usar `<time>` o normalizar las fechas de experiencia y certificaciones.
- Renumerar el Footer (`05 / NUEVAS OPORTUNIDADES` se mantiene) o modificar el Navbar.
- Cambiar el botón «Descargar CV» de Hero u otras secciones.
- Rediseñar Proyectos o Sobre mí más allá de cambiar su `labelSectionColor` a `text-secondary-text`.
- Modificar el contrato de `LabelSection`, `ActionButton`, `ButtonPrimary`, `ButtonSecondary`, `FilterButtons` o `buttonStyles.ts`.
- Agregar estado, efectos, persistencia, backend, dependencias nuevas o pruebas automatizadas.

## Modelo de datos

Esta funcionalidad no introduce nuevas estructuras de datos persistidas ni estado. Modifica datos estáticos existentes y el contrato de `Certification`.

En `src/data/experiences.ts`, `Experience` conserva su interfaz actual:

```ts
export interface Experience {
  id: number;
  company: string;
  role: string;
  employmentType: string;
  category: "development" | "additional";
  startDate: string;
  endDate: string;
  description: string[];
  technologies: string[];
}
```

Cambios concretos:

- El `id: 3` (Leo Burnett, `Diseñador Web & Desarrollador Frontend`) cambia su `description` a:
  - `"Maquetado de sitios para Mercedes-Benz, Philip Morris y Nivea."`
  - `"Piezas digitales, animaciones y newsletters."`
  - `"Trabajo en equipo con diseño y desarrollo."`
- Los registros `id: 4` a `id: 7` con `category: "additional"` quedan intactos en el archivo y fuera del render de la sección.
- El `id: 2` conserva `role: "Desarrollador Frontend"` y `employmentType: "Freelance"`; el sufijo visible se deriva así:

```ts
const roleLabel =
  experience.employmentType === "Freelance"
    ? `${experience.role} (freelance)`
    : experience.role;
```

En `src/data/certification.ts`, se elimina `certificateUrl` de la interfaz y de todos los registros:

```ts
export interface Certification {
  id: number;
  title: string;
  institution: string;
  instructor?: string;
  year: string;
}
```

Cambios concretos en los datos de certificaciones:

- `id: 1`: `title: "React / TypeScript"`.
- `id: 2`: `institution: "devTalles"`.
- `id: 6`: `title: "Diseño UX/UI"`.
- Los 8 registros conservan `institution`, `instructor` cuando existe y `year`; ninguno tiene URL.

Contratos de componentes:

```ts
interface WorkExperienceItemProps {
  experience: Experience;
}

interface CertificationsItemProps {
  certification: Certification;
}

interface LabelSectionProps {
  numberSection: string;
  labelSection: string;
  labelColor: string;
  title: ReactNode;
  labelSectionColor: string;
  subtitle?: string;
  action?: ReactNode;
}
```

- `CareerJourneySection` no recibe props y pasa a ser el único `<section>` de la banda.
- `CertificationsColumn` no recibe props, importa `certifications` y renderiza el título `Formación continua.` y la lista.
- `CertificationsItem` recibe solo `certification`; ya no importa `ButtonSecondary`.
- `LabelSection` conserva su interfaz sin cambios; solo cambian los valores de `labelSectionColor` en sus consumidores claros y se elimina su uso en la columna de certificaciones.
- El CTA «Descargar CV» reutiliza `cvDownload` de `src/data/contact.ts` sin modificar su contrato.

## Plan de implementación

1. **Corregir el contraste de labels en consumidores claros.** En `src/sections/career-journey/CareerJourneySection.tsx`, `src/sections/certifications/CertificationsSection.tsx`, `src/sections/projects/ProjectsSection.tsx` y `src/sections/about-me/AboutMeSections.tsx`, reemplazar `labelSectionColor={"text-muted-dark"}` por `labelSectionColor={"text-secondary-text"}`. En `Footer.tsx` conservar `text-muted-dark`. Prueba manual: todos los labels sobre fondo claro se ven oscuros y legibles; el Footer mantiene su apariencia sobre `bg-charcoal`.

2. **Limpiar datos y presentación de certificaciones.** En `src/data/certification.ts`, quitar `certificateUrl` de la interfaz y de los 8 registros, y aplicar los cambios de `title` e `institution` indicados. En `src/sections/certifications/CertificationsItem.tsx`, eliminar `ButtonSecondary` y el bloque del botón, renderizar un `<li>` con borde superior usando `border-border` y `py-5`, título `<h3>` y año en una fila `flex items-start justify-between gap-3`, y metadata condicional `[certification.institution, certification.instructor].filter(Boolean).join(" · ")` en `text-xs text-secondary-text`. En `src/sections/certifications/CertificationsSection.tsx` (que por ahora sigue siendo una sección propia hasta el paso 4), quitar el `LabelSection` y su subtítulo, renderizar `<h2 className="text-3xl">Formación continua.</h2>` y cambiar la grilla por `<ul>` con `grid grid-cols-1 gap-x-10 sm:grid-cols-2`. Prueba manual: se ven los 8 certificados en dos columnas, sin botón «Ver certificado», sin clase `color-muted-dark`, sin separador colgante cuando no hay instructor y con los títulos renombrados.

3. **Reestructurar el timeline y la sección de experiencia.** En `src/data/experiences.ts`, actualizar los tres bullets del `id: 3`. En `src/sections/career-journey/WorkExperienceItem.tsx`, migrar a utilidades Tailwind con tokens: fecha en `font-mono text-xs text-secondary-text` con separador `—`, rótulo derivado `(freelance)` según `employmentType`, `<h3>` de rol, empresa en `text-secondary-text`, bullets `<ul>`/`<li>` con `list-disc pl-5`, y marcador decorativo con `aria-hidden="true"`. En `src/sections/career-journey/CareerJourneySection.tsx`, actualizar label a `EL CAMINO RECORRIDO` y título a `Experiencia.`, eliminar el párrafo introductorio, el botón «Descargar CV» de su ubicación original, el bloque de experiencias adicionales y sus imports (`cvDownload`, `ButtonSecondary`) —el botón se reincorpora al pie en el paso 5—; convertir la sección en una columna full-width con `app-container` y el timeline debajo del encabezado en un `<ol className="relative ...">` con línea vertical continua a nivel de lista y cada ítem en `<li>`, sin `bg-soft-background` ni la clase `development`. Eliminar `CareerJourneySection.css` y su import. Prueba manual: la sección muestra solo el label de experiencia, el título `Experiencia.` y los 3 roles principales con línea continua, dots oscuros y fechas mono; no aparecen el párrafo introductorio ni las experiencias adicionales y no hay estilos globales `.date` afectando otros componentes.

4. **Unificar la banda de dos columnas.** Renombrar `src/sections/certifications/CertificationsSection.tsx` a `src/sections/certifications/CertificationsColumn.tsx` con export `CertificationsColumn`, eliminando su `<section>` y su `app-container` propios; debe renderizar un contenedor `min-w-0` con el `<h2>` `Formación continua.` y la lista `<ul>`. En `CareerJourneySection.tsx`, mantener el único `<section id="experiencia" className="scroll-mt-20 py-10">` con `app-container` y un grid `grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14`: columna izquierda con `LabelSection` + timeline y columna derecha con `<CertificationsColumn />`. Compensar solo desde `lg` la altura del label ausente en la derecha (por ejemplo con `lg:pt-9`) para alinear ambos `<h2>`. Quitar de `src/App.tsx` el import y el render de `CertificationsSection`. Prueba manual: en escritorio hay dos columnas con Experiencia a la izquierda y Formación continua a la derecha, una sola etiqueta `03 / EL CAMINO RECORRIDO`, títulos alineados, grilla de certificaciones de 2 columnas desde `sm`; en móvil y tablet se apilan en orden Experiencia → Formación continua sin scroll horizontal.

5. **Agregar el CTA «Descargar CV» al pie de la banda.** En `src/sections/career-journey/CareerJourneySection.tsx`, reimportar `cvDownload` desde `src/data/contact.ts` y `ButtonSecondary` desde `src/components/ui/ButtonSecondary.tsx`; debajo del grid de dos columnas renderizar `<div className="mt-8 flex justify-end">` con `<ButtonSecondary textBoton="Descargar CV" href={cvDownload.href} download={cvDownload.downloadName} theme="light" />`. Prueba manual: el botón queda debajo de las certificaciones, alineado a la derecha en escritorio; en móvil y tablet aparece al final de la sección con el ancho completo del botón y sin scroll horizontal. El botón de Hero sigue funcionando igual.

## Criterios de aceptación

- [ ] `npm run lint` finaliza sin errores.
- [ ] `npm run build` finaliza sin errores de TypeScript ni de Vite.
- [ ] Existe un único `<section id="experiencia">` con `scroll-mt-20` y un solo `app-container` para toda la banda.
- [ ] La banda usa un grid de dos columnas desde `lg` y una columna por debajo de `lg`.
- [ ] En `lg`, `Experiencia.` y `Formación continua.` comparten la misma altura visual de título.
- [ ] La sección ya no tiene `bg-soft-background` ni `border-b`.
- [ ] El único `LabelSection` de la banda renderiza `03 / EL CAMINO RECORRIDO` y el título `Experiencia.`.
- [ ] No existe el texto `MI CAMINO RECORRIDO`, `04 / CERTIFICADOS Y CURSOS` ni `Formación y desarrollo profesional.` en la UI.
- [ ] `Formación continua.` se renderiza como `<h2>` y no tiene subtítulo.
- [ ] No aparecen el párrafo «Cada equipo me dejó…», «Ver trayectoria completa», «Ver los 8 cursos y certificados» ni «Ver certificado» en la banda.
- [ ] La banda muestra el botón «Descargar CV» debajo del grid, con ancho completo en móvil y alineado a la derecha desde `sm`, como último elemento de la sección.
- [ ] El botón «Descargar CV» usa `ButtonSecondary` con `cvDownload`, `download={cvDownload.downloadName}` y `theme="light"`, y descarga el PDF.
- [ ] En móvil y tablet el botón «Descargar CV» queda al final de la sección, sin superponerse ni generar scroll horizontal.
- [ ] El bloque «Otras experiencias adicionales» no está en el DOM.
- [ ] Se renderizan exactamente 3 experiencias: Improntus, Leo Burnett (`Desarrollador Frontend (freelance)`) y Leo Burnett (`Diseñador Web & Desarrollador Frontend`).
- [ ] El texto `(freelance)` se deriva de `employmentType === "Freelance"` y no está hardcodeado en el rol.
- [ ] Los 4 registros con `category: "additional"` siguen existiendo en `src/data/experiences.ts`.
- [ ] Los bullets del tercer rol coinciden exactamente con los tres textos definidos en el alcance.
- [ ] El timeline se renderiza como `<ol>` con hijos `<li>`, cada experiencia como `<article>` y cada rol con `<h3>`.
- [ ] La línea vertical del timeline es continua entre los tres ítems, sin cortes en los espacios.
- [ ] Los dots del timeline son oscuros y sólidos; ninguno usa verde lima ni la clase `active`.
- [ ] Las fechas del timeline usan `font-mono text-xs text-secondary-text` y el separador `—`.
- [ ] Los marcadores decorativos del timeline tienen `aria-hidden="true"`.
- [ ] `src/sections/career-journey/CareerJourneySection.css` no existe y no está importado en ningún archivo.
- [ ] No quedan selectores globales `.date`, `.title`, `.company`, `.text`, `.line` ni `.dot` en la sección.
- [ ] No existe la clase CSS `development` en el `className` de `CareerJourneySection.tsx`; el filtro por `category === "development"` se conserva.
- [ ] Los archivos de experiencia y certificaciones no usan colores hex hardcodeados como `#1a1a1a`, `#666`, `#d4d4d4` o `border-[#ccc]`.
- [ ] `CertificationsItem.tsx` no importa `ButtonSecondary` y no renderiza ningún `<span aria-disabled="true">`.
- [ ] Los 8 certificados se renderizan como `<ul>` con hijos `<li>` y cada título es un `<h3>`.
- [ ] Cada certificación muestra título y año en la primera fila, con el año alineado a la derecha, y la institución debajo.
- [ ] Los 6 certificados sin `instructor` muestran solo `institución` y no terminan en `·` ni muestran un separador colgante.
- [ ] Los certificados con `instructor` muestran `institución · instructor`.
- [ ] `CertificationsItem.tsx` no contiene `color-muted-dark` y usa `text-secondary-text`.
- [ ] `certificateUrl` no existe en la interfaz `Certification` ni en los registros de `src/data/certification.ts`.
- [ ] Los títulos visibles son `React / TypeScript`, `Diseño UX/UI` y la institución visible es `devTalles`.
- [ ] En la grilla de certificaciones hay 1 columna por debajo de `sm` y 2 columnas desde `sm`, en todos los anchos, sin desborde horizontal.
- [ ] `ProjectsSection.tsx`, `AboutMeSections.tsx` y `CareerJourneySection.tsx` pasan `labelSectionColor={"text-secondary-text"}`.
- [ ] Ningún consumidor de `LabelSection` sobre fondo claro usa `text-muted-dark`; `Footer.tsx` conserva `text-muted-dark`.
- [ ] `App.tsx` ya no importa ni renderiza `CertificationsSection`; solo renderiza `CareerJourneySection`.
- [ ] `CertificationsColumn` existe en `src/sections/certifications/CertificationsColumn.tsx` y no envuelve su contenido en `<section>` ni en `app-container`.
- [ ] El Footer sigue mostrando `05 / NUEVAS OPORTUNIDADES`.
- [ ] El botón «Descargar CV» de Hero sigue funcionando.
- [ ] En 320, 375, 768, 1024, 1280 y 1440 px no hay scroll horizontal (`scrollWidth <= innerWidth`).

## Decisiones

- **Sí:** unificar Experiencia y Formación continua en una banda de dos columnas desde `lg`. Reproduce la composición de la referencia y comparte el fondo claro de la sección.
- **No:** conservar el `bg-soft-background` de la columna del timeline. Rompería la banda uniforme de la referencia.
- **Sí:** dejar un solo label principal (`03 / EL CAMINO RECORRIDO`). El usuario pidió eliminar el label de certificaciones; `Formación continua.` queda como título de la columna derecha.
- **No:** incluir los CTA «Ver trayectoria completa ↗» y «Ver los 8 cursos y certificados ↗». El usuario decidió no mostrarlos en esta iteración.
- **Sí:** agregar «Descargar CV» al pie inferior derecho de la banda, debajo del grid de dos columnas, reutilizando `ButtonSecondary` con `theme="light"` y `cvDownload`. El botón de Hero se mantiene.
- **Sí:** mantener el comportamiento responsive de `ButtonSecondary` (`w-full` en móvil y `sm:w-auto` desde `sm`) dentro de un contenedor `flex justify-end` para alinear el CTA a la derecha sin desbordes.
- **Sí:** eliminar el párrafo introductorio de experiencia. La referencia no lo muestra y el timeline queda directo bajo el título.
- **Sí:** retirar de la UI las experiencias adicionales y conservar sus datos en `experiences.ts`. Se evita el contenido perdido en móvil sin ampliar el alcance; una futura página de trayectoria podrá consumirlos.
- **Sí:** derivar `(freelance)` de `employmentType`. Evita hardcodear la condición en un solo rol y mantiene el dato como fuente de verdad.
- **Sí:** actualizar copy y datos a la referencia, incluida la reescritura de bullets del tercer rol. El usuario confirmó la referencia como fuente de verdad.
- **Sí:** omitir por completo «Ver certificado» y eliminar `certificateUrl`. El usuario confirmó que no se van a usar URLs de certificado por ahora.
- **Sí:** reestructurar cada certificación en dos filas y usar `<ul>`/`<li>` con `<h3>`. Mejora jerarquía visual y semántica.
- **Sí:** corregir `labelSectionColor` a `text-secondary-text` en todos los consumidores sobre fondo claro. El token `text-muted-dark` está recomendado para superficies oscuras y no cumple contraste AA sobre fondo claro.
- **No:** cambiar globalmente el token `--color-muted-dark`. Afectaría Hero, Navbar y Footer, donde el token sí está pensado para fondos oscuros.
- **Sí:** migrar el CSS del timeline a utilidades Tailwind con tokens y eliminar `CareerJourneySection.css`. Evita selectores globales y colores hardcodeados; ya existen los tokens necesarios (`--color-primary-text`, `--color-secondary-text`, `--color-border`).
- **No:** usar `<time>` para fechas. Los datos son strings de visualización sin fecha normalizada; incorporarlo requiere otro modelo de fechas.
- **Sí:** conservar las carpetas actuales y convertir `CertificationsSection` en `CertificationsColumn`. Reduce movimiento de archivos y mantiene `CareerJourneySection` como punto de entrada de la banda.
- **No:** renumerar el Footer de `05` a `04`. Queda fuera del alcance de esta spec.
- **No:** modificar el contrato de `LabelSection`, `ActionButton` o `ButtonSecondary`. Los ajustes se limitan a valores de props y a dejar de usar `ButtonSecondary` en certificaciones.

## Riesgos

| Riesgo                                                                                                                            | Mitigación                                                                                                                                                                           |
| --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Renombrar `CertificationsSection.tsx` a `CertificationsColumn.tsx` deja imports desactualizados en `App.tsx` o en otros archivos. | Actualizar el renombre, `CareerJourneySection.tsx` y `App.tsx` en el mismo paso; validar con `npm run build`.                                                                        |
| Quitar `certificateUrl` del modelo rompe `CertificationsItem` o `CertificationsSection` si se hace antes de tiempo.               | Cambiar `certification.ts`, `CertificationsItem.tsx` y `CertificationsSection.tsx` en el mismo paso 2.                                                                               |
| La línea continua del timeline puede desalinearse de los dots en fechas o ítems de varias líneas.                                 | Anclar la línea al `<ol>` y posicionar los dots de forma absoluta dentro de cada `<li>`; revisar 320, 375, 768, 1024, 1280 y 1440 px.                                                |
| Alinear `Formación continua.` sin label puede desfasarse en móvil si se aplica un margen fijo en todos los breakpoints.           | Aplicar la compensación solo desde `lg` y verificar la línea base de ambos `<h2>` en 1024, 1280 y 1440 px.                                                                           |
| Eliminar `CareerJourneySection.css` mientras algún componente todavía usa sus clases deja el timeline sin estilos.                | Migrar `WorkExperienceItem` y `CareerJourneySection` en el mismo paso 3 antes de borrar el archivo.                                                                                  |
| Los títulos largos de certificaciones pueden comprimirse o desbordar en la columna derecha a 1024 px.                             | Usar `min-w-0`, `break-words` y `shrink-0` en el año; permitir salto de línea y verificar 1024, 1280 y 1440 px.                                                                      |
| La metadata de certificaciones puede dejar un separador `·` colgante cuando falta `instructor`.                                   | Construir el texto con `filter(Boolean).join(" · ")` y comprobar los 6 registros sin instructor.                                                                                     |
| Al quitar el bloque de experiencias adicionales se podrían borrar también sus datos.                                              | Eliminar solo el render de la sección y comprobar que los 4 registros `additional` permanecen en `experiences.ts`.                                                                   |
| El CTA «Descargar CV» puede desalinearse o desbordar en móvil y tablet.                                                           | Renderizarlo debajo del grid dentro de `mt-8 flex justify-end`, conservar el comportamiento `w-full sm:w-auto` de `ButtonSecondary` y verificar 320, 375, 768, 1024, 1280 y 1440 px. |

## Qué NO está en esta especificación

- React Router, páginas de trayectoria o certificados ni destinos reales de enlaces.
- Los CTA «Ver trayectoria completa ↗» y «Ver los 8 cursos y certificados ↗», u otros CTA al pie distintos de «Descargar CV».
- El botón «Ver certificado» y cualquier URL de certificado.
- El campo `certificateUrl` en el modelo o en los datos.
- La UI de experiencias adicionales o la página de trayectoria completa.
- `<time>` y normalización de fechas.
- Renumeración del Footer o cambios en el Navbar.
- Cambios en el botón «Descargar CV» de Hero u otras secciones (solo se agrega el CTA al pie de la banda de experiencia).
- Rediseño de Proyectos o Sobre mí más allá de su `labelSectionColor`.
- Cambios en `LabelSection`, `ActionButton`, `ButtonPrimary`, `ButtonSecondary`, `FilterButtons` o `buttonStyles.ts`.
- Estado, persistencia, backend, dependencias nuevas o pruebas automatizadas.

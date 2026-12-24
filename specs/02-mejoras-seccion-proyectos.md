# SPEC 02 — Mejoras de la sección de proyectos

> **Estado:** Aprobado
> **Depende de:** SPEC 01
> **Fecha:** 2026-12-24
> **Objetivo:** Alinear la sección de proyectos con la referencia visual y resolver sus problemas de paginación, accesibilidad, semántica, datos y limpieza de código, manteniendo los espaciados internos actuales y estableciendo un ancho máximo global de 96rem para toda la app sin cambiar colores ni fondos full-bleed.

## Por qué existe esta especificación

La auditoría `specs/audits/02-section-projects-audit.md` detectó que la sección de proyectos renderiza todos los proyectos sin paginación, expone controles sin acción o sin nombre accesible, tiene HTML inválido en los filtros compartidos y contiene errores de datos y código residual. Esta spec fija cómo corregir esos puntos reutilizando los botones existentes o creando un componente compartido, sin afectar la composición visual de About Me.

Además, se incorpora un requisito transversal de layout: todo el contenido de la app debe quedar dentro de un contenedor centrado de `96rem`, manteniendo los fondos y bordes de sección a ancho completo. Esta actualización reemplaza la restricción anterior de no modificar anchos.

## Alcance

**Dentro:**

- Conservar los textos actuales de la cabecera: `TRABAJOS SELECCIONADOS`, `Algunos de mis trabajos` y su subtítulo.
- Agregar a `LabelSection` un prop opcional `action` para renderizar una acción a la derecha del título sin alterar el layout de las demás secciones.
- Aplicar tipografía monoespaciada (`font-mono`) al label de `LabelSection` en todas las secciones para mantener consistencia visual.
- Agregar el enlace `Explorar proyectos` con `href="#"` provisional en la cabecera de la sección de proyectos, con icono `arrow-up-right`.
- Crear un componente reutilizable `ActionButton` en `src/components/ui/` que renderice un `<button type="button">` con `onClick` o un `<a>` con `href`, con variantes visuales e iconos configurables.
- Implementar paginación progresiva en `ProjectGrid`: 3 proyectos visibles por pestaña, 3 adicionales por clic hasta un máximo de 6 y reinicio a 3 al cambiar el filtro activo.
- Mostrar el control `Ver más proyectos` sin contador cuando queden proyectos por mostrar.
- Convertir `Ver más proyectos` en un enlace `<a href="#">` cuando ya se muestran 6 proyectos y el filtro activo tiene más de 6.
- Ocultar el control cuando ya no queden proyectos por mostrar en el filtro activo.
- Corregir la accesibilidad de `FilterButtons`: `type="button"`, `aria-pressed`, `role="group"` con `aria-label` configurable, foco visible, contenido válido con `<span>` y sin `console.log`.
- Hacer configurable el tamaño de los iconos de `FilterButtons` y usar iconos compactos solo en la sección de proyectos; About Me conserva `size-8`.
- Cambiar la etiqueta visible del filtro `Magento` a `Magento 2` mediante el formato `FilterOption`.
- Separar la grilla en `ProjectList` y `ProjectCard` con semántica `ul`, `li`, `article` y `h3`.
- Mantener visible el botón de ojo de cada tarjeta en estado deshabilitado y sin acción hasta que se defina la vista de detalle.
- Renderizar el enlace de GitHub solo cuando `project.urlGitHub` tenga contenido.
- Renderizar el enlace de demo solo cuando `project.urlPageDemo` tenga contenido.
- Agregar `rel="noopener noreferrer"` y `target="_blank"` a todos los enlaces externos de las tarjetas.
- Agregar `aria-label` descriptivos y áreas táctiles ampliadas a las acciones de las tarjetas.
- Aplicar `aspect-[16/10]`, `object-cover` y `object-top` a las imágenes de las tarjetas.
- Corregir las URLs de demo de `Sole Perú` y `S-Collection Perú`.
- Corregir los errores tipográficos de títulos, subtítulos y copys de `src/data/projects.ts`.
- Quitar `console.log` y atributos `data-tsd-source` dentro del área auditada.
- Eliminar la clase muerta `proyects` y unificar el borde inferior en `ProjectsSection` y `AboutMeSections`.
- Actualizar las llamadas a `ProjectList`, `ProjectGrid`, `FilterButtons` y `LabelSection` afectadas por los nuevos contratos.
- Mantener intactos los usos actuales de `ButtonPrimary`, `ButtonSecondary` y `buttonStyles.ts` en Hero, Career Journey y Certifications.
- Aplicar un contenedor global centrado de `96rem` (`max-width: 96rem`, `padding-inline: 1.25rem`) a todo el contenido de Navbar, Hero, Projects, About Me, Career Journey, Certifications y Footer.
- Mantener los fondos y bordes de sección a ancho completo del viewport, sin limitarlos al contenedor de `96rem`.
- Alinear todas las secciones a los mismos bordes izquierdo y derecho sin modificar colores, tipografías, columnas ni gaps.

**Fuera de alcance (para especificaciones futuras):**

- Configurar React Router o crear la página de listado completo de proyectos.
- Implementar la vista o modal de detalle del proyecto y conectar el botón de ojo.
- Cambiar los textos de cabecera por los de la captura de referencia (`PROYECTOS SELECCIONADOS`, `Diseño convertido en código.`) ni eliminar el subtítulo actual.
- Modificar las columnas de la grilla, `gap-5` ni `py-3.75` de los filtros (el ancho máximo global se rige por el contenedor de `96rem` indicado en el alcance).
- Agregar contador de proyectos restantes al botón `Ver más proyectos`.
- Rediseñar Hero, About Me, Career Journey, Certifications o Footer más allá de los ajustes compartidos indicados.
- Cambiar `ButtonPrimary` o `ButtonSecondary` en sus usos fuera de Proyectos.
- Agregar proyectos, reemplazar imágenes o modificar el modelo `Project` más allá de los datos corregidos.
- Incorporar pruebas automatizadas o un framework de tests.

## Modelo de datos

Esta funcionalidad no introduce nuevas estructuras de datos persistidas ni nuevas propiedades en `Project`. Reusa `Project`, `skills`, `skillCategories` y `SkillName` existentes, y modifica el formato de `filters` en `src/data/projects.ts` para soportar etiquetas distintas del identificador:

```ts
export const filters = [
  { id: "Todos", label: "Todos" },
  { id: "React", label: "React" },
  { id: "Magento", label: "Magento 2" },
  { id: "JavaScript", label: "JavaScript" },
  { id: "Python", label: "Python" },
] as const;

export type Filter = (typeof filters)[number]["id"];
```

Contratos de componentes:

```ts
interface ActionButtonProps {
  label: string;
  href?: string;
  onClick?: () => void;
  icon?: "arrow-up-right" | "chevron-down";
  variant?: "ghost" | "outline";
  classAddicional?: string;
}

interface LabelSectionProps {
  numberSection: string;
  labelSection: string;
  labelColor: string;
  title: ReactNode;
  titleColor: string;
  subtitle?: string;
  action?: ReactNode;
}

interface FilterButtonsProps<T extends string> {
  filters: readonly (T | { id: T; label: string })[];
  activeFilter: T;
  images?: Record<string, string>;
  onChange: (filter: T) => void;
  count?: number;
  ariaLabel?: string;
  iconClassName?: string;
}

interface ProjectListProps {
  projects: Project[];
}

interface ProjectCardProps {
  project: Project;
}
```

- `ActionButton` renderiza `<a>` cuando recibe `href`; si no, renderiza `<button type="button">` con `onClick`.
- `ActionButton` con `variant="ghost"` se usa para `Explorar proyectos`; con `variant="outline"` se usa para `Ver más proyectos`.
- `FilterButtons` conserva `size-8` por defecto en `iconClassName`; la sección de proyectos pasa un tamaño compacto (`size-4`).
- `FilterButtons` agrega el badge de conteo solo cuando el filtro tiene `id === "Todos"`, no cuando `filter === "Todos"`.

## Plan de implementación

1. **Corregir datos de proyectos.** En `src/data/projects.ts`, actualizar `Sole Perú` a `urlPageDemo: "https://www.sole.com.pe/"` y `S-Collection Perú` a `urlPageDemo: "https://scollection.com.pe/"`. Corregir `Task Manger` a `Task Manager`, `Shoppind Cart` a `Shopping Cart` con subtítulo propio `Aplicación de carrito de compras.`, `Web Page - Philips Morris` a `Web Page - Philip Morris` y `entrabas` a `entradas`. Reemplazar `technologies` y el arreglo de strings `filters` por el arreglo de `FilterOption` con `Magento 2` y ajustar el tipo `Filter`. Prueba manual: `npm run dev` sigue compilando y la sección muestra los textos corregidos.

2. **Mejorar `FilterButtons` sin romper About Me.** En `src/components/ui/FilterButtons.tsx`, eliminar `console.log`, cambiar el `<p>` interno por `<span>`, agregar `type="button"`, `aria-pressed={activeFilter === id}`, `role="group"` con `aria-label` configurable, foco visible con `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus` y `aria-hidden="true"` en el icono de máscara. Agregar los props `ariaLabel` e `iconClassName` con `size-8` por defecto, eliminar el cast `id as T` y condicionar el badge de conteo a `id === "Todos"`. En `AboutMeSections.tsx`, pasar un `ariaLabel` descriptivo para las categorías sin cambiar el tamaño de sus iconos. Prueba manual: ambos filtros siguen funcionando y el conteo de `Todos` aparece en Proyectos.

3. **Crear estilos y componente de acción reutilizable.** En `src/components/ui/buttonStyles.ts`, conservar sin cambios `buttonBase`, `buttonSecondaryThemes`, `buttonSecondaryDisabled` y `ButtonSecondaryTheme`; agregar los estilos compartidos de `ActionButton` (`actionButtonBase` y `actionButtonVariants` para `ghost` y `outline`). Crear `src/components/ui/ActionButton.tsx` con el contrato definido, iconos `arrow-up-right` y `chevron-down` decorativos con `aria-hidden="true"`, área táctil mínima de 44px (`min-h-11`) y foco visible con el token `focus`. Prueba manual: Hero, Career Journey y Certifications mantienen sus botones sin cambios.

4. **Actualizar `LabelSection` y la cabecera de Proyectos.** En `src/components/sections/LabelSection.tsx`, agregar `font-mono` al label y renderizar `h2` y `action` en una fila `flex flex-wrap items-center justify-between gap-3`. En `src/sections/projects/ProjectsSection.tsx`, conservar los textos actuales, pasar un `ActionButton` con `label="Explorar proyectos"`, `href="#"`, `icon="arrow-up-right"` y `variant="ghost"` en el prop `action`, y quitar el fragmento innecesario. En `ProjectsSection.tsx` y `AboutMeSections.tsx`, eliminar la clase `proyects` y dejar `border-border/50 scroll-mt-20 border-b px-5 py-10`. Prueba manual: la cabecera muestra el CTA a la derecha del título y las demás secciones no cambian su layout.

5. **Separar la lista de la tarjeta.** Crear `src/components/sections/proyect/ProjectList.tsx` con el contrato `ProjectListProps`; renderizar `<ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">` y delegar cada ítem en `ProjectCard`. Refactorizar `src/components/sections/proyect/ProjectCard.tsx` para recibir `project: Project` y renderizar `<li><article>` con título `<h3>`; renombrar la interfaz a `ProjectCardProps`. Actualizar `ProjectGrid.tsx` para usar `ProjectList` en lugar del antiguo `ProjectCard` con arreglo. Prueba manual: se siguen viendo las 3 columnas en desktop y la grilla mantiene `gap-5`.

6. **Corregir presentación y semántica de la tarjeta.** En el contenedor de imagen, aplicar `aspect-[16/10] overflow-hidden rounded-2xl border border-border` y `object-cover object-top` en la `<img>`. En la fila de título, usar `flex items-start justify-between gap-3`, `min-w-0` en el `h3` y `shrink-0` en el bloque de acciones. En las etiquetas de tecnología, usar `key={skill?.id ?? technologie}`, mostrar `{skill?.name ?? technologie}` y renderizar la imagen del skill con `alt=""` y `aria-hidden="true"`. Prueba manual: las miniaturas mantienen proporción uniforme y los títulos largos se acomodan en móvil sin superponerse.

7. **Corregir acciones de la tarjeta.** En `ProjectCard.tsx`, renderizar el botón de ojo como `<button type="button" disabled>` con `aria-label={`Ver más info de ${project.title} (próximamente)`}`, estilos deshabilitados (`disabled:cursor-not-allowed disabled:opacity-50`) y sin `data-tsd-source`. Renderizar GitHub solo si `project.urlGitHub.trim() !== ""` y demo solo si `project.urlPageDemo.trim() !== ""`; ambos enlaces externos llevan `target="_blank"`, `rel="noopener noreferrer"` y `aria-label` con el nombre del proyecto. Ampliar las áreas táctiles de las acciones a 44×44px (`size-11`) manteniendo el icono en `size-5` y quitar todos los `data-tsd-source` restantes. Prueba manual: los proyectos sin GitHub no muestran enlace vacío y los que no tienen demo no muestran icono de demo.

8. **Implementar la paginación progresiva.** En `ProjectGrid.tsx`, agregar estado `visibleCount` inicializado en `3`, reiniciarlo a `3` dentro del handler que cambia el filtro activo (sin `useEffect`) y filtrar con `filteredProjects.slice(0, visibleCount)`. Calcular `hasMore = filteredProjects.length > visibleCount`. Si `visibleCount < 6`, renderizar `ActionButton` con `label="Ver más proyectos"`, `icon="chevron-down"` y `variant="outline"` cuyo `onClick` actualice `visibleCount` a `Math.min(visibleCount + 3, 6, filteredProjects.length)`. Si `visibleCount >= 6` y `filteredProjects.length > 6`, renderizar el mismo componente con `href="#"`, `icon="arrow-up-right"` y `variant="outline"`. No renderizar ningún control cuando `hasMore` sea falso. Centrar el control debajo de la grilla con `mt-5 flex justify-center` y pasar a `FilterButtons` el `ariaLabel` de proyectos y el `iconClassName` compacto. Prueba manual: con `Todos` se ven 3 proyectos, se carga hasta 6 y luego aparece el enlace provisional; con `Magento 2` (7 proyectos) ocurre el mismo flujo; con un filtro de 4 o 5 proyectos el botón desaparece tras mostrar todos.

9. **Alinear toda la app a 96rem.** En `src/index.css`, crear la utilidad `app-container` con `width: 100%`, `max-width: 96rem`, `margin-inline: auto` y `padding-inline: 1.25rem`. Aplicarla en `Navbar.tsx`, `HeroSections.tsx`, `ProjectsSection.tsx`, `AboutMeSections.tsx`, `CertificationsSection.tsx` y `Footer.tsx`. En `CareerJourneySection.tsx`, limitar la columna izquierda con `md:ml-auto md:w-1/2 md:max-w-[48rem]`, mantener el fondo `bg-soft-background` de la columna derecha a ancho completo y limitar su contenido interno con `mr-auto w-full max-w-[48rem]`; ajustar el padding horizontal de `.work-experience-list` a `1.25rem` para alinear el contenido. Mantener `border-b` y los fondos de sección a ancho completo. Prueba manual: a partir de 1536px todos los bloques de contenido comparten los mismos bordes izquierdo y derecho y no aparece scroll horizontal.

## Criterios de aceptación

- [ ] `npm run build` finaliza sin errores de TypeScript ni de Vite.
- [ ] `npm run lint` finaliza sin errores.
- [ ] La sección de proyectos conserva `py-10`, `scroll-mt-20` y `border-b`, su contenido usa el contenedor `app-container` con `px-5`, y la grilla conserva `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` y `gap-5`.
- [ ] La cabecera mantiene los textos `TRABAJOS SELECCIONADOS`, `Algunos de mis trabajos` y su subtítulo actual.
- [ ] La cabecera muestra el enlace `Explorar proyectos` con `href="#"` y icono `arrow-up-right` a la derecha del título.
- [ ] El label de `LabelSection` usa `font-mono` en todas las secciones.
- [ ] `LabelSection` sin prop `action` conserva el layout de las demás secciones.
- [ ] Al abrir Proyectos se muestran exactamente 3 proyectos.
- [ ] Al pulsar `Ver más proyectos` se muestran 3 proyectos adicionales hasta completar 6 como máximo.
- [ ] El botón `Ver más proyectos` no muestra contador numérico.
- [ ] Con 6 proyectos visibles y más de 6 en el filtro activo, el control es un `<a href="#">` con texto `Ver más proyectos`.
- [ ] Cuando el filtro activo tiene 4 o 5 proyectos, el control desaparece después de mostrar todos.
- [ ] Al cambiar entre `Todos`, `React`, `Magento 2`, `JavaScript` y `Python`, la cantidad visible vuelve a 3.
- [ ] El filtro `Magento` muestra la etiqueta `Magento 2`.
- [ ] Los botones de filtro tienen `type="button"`, `aria-pressed` correcto y foco visible con el token `focus`.
- [ ] El contenedor de filtros tiene `role="group"` y un `aria-label` descriptivo en Proyectos y en About Me.
- [ ] El botón de filtro no contiene un `<p>`; el texto se renderiza con `<span>`.
- [ ] El badge de conteo aparece en `Todos` y no desaparece al cambiar `filters` a objetos.
- [ ] About Me conserva iconos de filtro `size-8` y su filtrado funciona igual que antes.
- [ ] No se registra `console.log` en `FilterButtons.tsx`.
- [ ] No existen atributos `data-tsd-source` en `ProjectCard.tsx`, `ProjectsSection.tsx`, `ProjectGrid.tsx` ni `LabelSection.tsx`.
- [ ] La lista de proyectos se renderiza como `<ul>` con hijos `<li>`.
- [ ] Cada tarjeta se renderiza como un `<article>` y su título es un `<h3>`.
- [ ] El botón de ojo está visible, tiene `type="button"`, está deshabilitado, tiene aria-label descriptivo y no ejecuta ninguna acción.
- [ ] Los proyectos con `urlGitHub: ""` no renderizan enlace de GitHub.
- [ ] Los proyectos con `urlPageDemo: ""` no renderizan enlace de demo.
- [ ] Todos los enlaces externos de las tarjetas tienen `target="_blank"` y `rel="noopener noreferrer"`.
- [ ] Las acciones de las tarjetas tienen nombre accesible que incluye el título del proyecto y un área táctil de 44×44px.
- [ ] Las imágenes de proyecto se muestran en un contenedor `aspect-[16/10]` con `object-cover object-top`.
- [ ] Las etiquetas de tecnología usan una key estable aun cuando el skill no exista en `skills.ts` y no se renderizan vacías.
- [ ] `Sole Perú` enlaza a `https://www.sole.com.pe/` y `S-Collection Perú` enlaza a `https://scollection.com.pe/`.
- [ ] Los textos `Task Manager`, `Shopping Cart`, `Aplicación de carrito de compras.`, `Web Page - Philip Morris` y `entradas` están corregidos.
- [ ] `ButtonPrimary` y `ButtonSecondary` se renderizan sin cambios en Hero, Career Journey y Certifications.
- [ ] No existe la clase `proyects` en `ProjectsSection.tsx` ni en `AboutMeSections.tsx`.
- [ ] Toda la información de Navbar, Hero, Projects, About Me, Career Journey, Certifications y Footer se mantiene dentro de un contenedor centrado de `96rem`.
- [ ] Los bordes izquierdos y derechos del contenido principal coinciden entre todas las secciones.
- [ ] Los fondos y bordes de sección (`bg-charcoal`, `bg-soft-background`, `border-b`) permanecen a ancho completo del viewport.
- [ ] Career Journey mantiene el fondo gris de su columna derecha a ancho completo y sus columnas alineadas al contenedor de `96rem`.
- [ ] No se modificaron colores, tipografías, columnas ni gaps como parte del ajuste de ancho.
- [ ] En 320px, 375px, 768px, 1024px, 1440px y 1920px no hay scroll horizontal (`scrollWidth <= innerWidth`).

## Decisiones

- **Sí:** agregar `Explorar proyectos` con `href="#"` provisional. El usuario confirmó el CTA y React Router queda para otra spec.
- **No:** reemplazar los textos de cabecera por los de la referencia. El usuario pidió conservar los textos actuales por ahora.
- **Sí:** mostrar `Ver más proyectos` sin contador. El usuario lo pidió explícitamente; se descarta el contador de restantes de la referencia.
- **Sí:** mantener visible el botón de ojo en estado deshabilitado. El usuario decidió conservarlo visible hasta definir la vista de detalle; se descarta ocultarlo o dejarlo enfocable sin acción.
- **Sí:** crear `ActionButton` con variantes `ghost` y `outline` y estilos compartidos en `buttonStyles.ts`. `ButtonPrimary` y `ButtonSecondary` tienen geometría y temas pensados para Hero y Career Journey; forzarlos en la cabecera y la paginación rompería esos usos.
- **Sí:** aplicar las correcciones de accesibilidad y HTML de `FilterButtons` globalmente. Es un componente compartido y el HTML inválido y la falta de estado accesible afectan tanto a Proyectos como a About Me.
- **Sí:** hacer configurable el tamaño del icono de los filtros y usar `size-4` solo en Proyectos. About Me conserva su apariencia actual.
- **Sí:** cambiar el label del filtro a `Magento 2` mediante `FilterOption`. Es una corrección de etiqueta recomendada por la auditoría y no altera el identificador de filtrado.
- **Sí:** separar `ProjectList` de `ProjectCard`. `ProjectCard` deja de representar una lista completa y la semántica `ul`/`li`/`article`/`h3` queda en el componente adecuado.
- **Sí:** usar `aspect-[16/10]` con `object-cover object-top`. Prioriza la parte superior de las capturas y unifica la proporción visual de la grilla.
- **Sí:** corregir las URLs reales de `Sole Perú` y `S-Collection Perú` aportadas por el usuario.
- **Sí:** reiniciar `visibleCount` en el handler del filtro y no con un `useEffect`. Evita estado derivado y un render extra.
- **Sí:** eliminar `proyects` y unificar `border-b` también en `AboutMeSections`. La clase es compartida y estaba muerta en ambas secciones.
- **Sí:** incorporar un contenedor global de `96rem` centrado para toda la app manteniendo fondos full-bleed y sin cambios de color. El usuario lo solicitó explícitamente; reemplaza la restricción anterior de no modificar anchos.

## Riesgos

| Riesgo                                                                                             | Mitigación                                                                                                                        |
| -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `FilterButtons` se comparte con About Me y los cambios podrían alterar su filtrado o apariencia.   | Mantener `iconClassName` con `size-8` por defecto, pasar el `ariaLabel` desde cada consumidor y probar ambos filtros manualmente. |
| Cambiar `filters` de strings a objetos puede romper la condición que muestra el conteo de `Todos`. | Condicionar el badge a `id === "Todos"` y verificar que el número de proyectos aparezca en la sección de proyectos.               |
| La división de `ProjectCard` en `ProjectList` y `ProjectCard` puede dejar imports desactualizados. | Actualizar todos los consumidores en el mismo paso y validar con `npm run build`.                                                 |
| El recorte a 16:10 puede ocultar contenido de las capturas.                                        | Usar `object-top` para priorizar la cabecera de cada sitio y revisar visualmente las 15 tarjetas.                                 |
| Los botones de acción más grandes pueden comprimir títulos largos en móvil.                        | Aplicar `min-w-0`, `gap-3` y `shrink-0` en la fila de título y verificar 320px y 375px.                                           |
| Los enlaces provisionales `href="#"` desplazan la página al inicio.                                | Aceptado hasta implementar React Router; el destino se actualizará en la spec de rutas.                                           |
| El contenedor global podría desalinear Career Journey por su fondo dividido.                       | Mantener el fondo de la columna derecha full-bleed y limitar el contenido de cada mitad a `48rem` para coincidir con los `96rem`. |

## Qué NO está en esta especificación

- Configuración de React Router ni página de listado completo de proyectos.
- Vista o modal de detalle de proyecto y acción real del botón de ojo.
- Cambio de textos de cabecera a los de la captura de referencia.
- Contador de proyectos restantes en `Ver más proyectos`.
- Cambios de columnas, gaps o paddings internos de la sección más allá del contenedor global de `96rem` y la alineación horizontal indicada.
- Rediseño de otras secciones más allá de los ajustes de `LabelSection`, `FilterButtons`, la limpieza de `proyects` en About Me y la alineación al contenedor global de `96rem`.
- Modificación de `ButtonPrimary`, `ButtonSecondary` o sus usos en Hero, Career Journey y Certifications.
- Nuevos proyectos, imágenes o propiedades del modelo `Project`.
- Pruebas automatizadas o framework de tests.

# SPEC 03 — Mejoras de la sección Sobre mí

> **Estado:** Aprobado
> **Depende de:** SPEC 02
> **Fecha:** 2026-12-24
> **Objetivo:** Alinear la sección Sobre mí con la referencia visual y resolver el salto de layout de sus filtros, la selección de tecnologías principales, la accesibilidad de iconos y rótulos, el CTA faltante y las inconsistencias de sus componentes compartidos sin modificar los textos actuales.

## Por qué existe esta especificación

La auditoría `specs/audits/03-about-me-audit.md` detectó un layout shift al cambiar de filtro, tecnologías principales de más respecto de la referencia, un CTA ausente, rótulos e iconos con estilos y semántica inconsistentes, y deuda técnica en componentes compartidos con Proyectos.

Esta spec fija las decisiones para corregir esos puntos reutilizando `ActionButton`, `LabelSection` y `FilterButtons`, sin extender el trabajo a React Router ni modificar los textos de la sección.

## Alcance

**Dentro:**

- Conservar sin cambios el título `Desarrollo, aprendizaje y evolución`, el label `UN POCO SOBRE MI`, los dos párrafos de la biografía, el bloque de la licenciatura en UNLa y la frase `Otras tecnologías y herramientas con las que he trabajado durante mi trayectoria laboral y academica.`, incluida su grafía actual.
- Dejar `featured: true` solo en React, JavaScript, TypeScript, Magento 2, Tailwind CSS y Git.
- Renombrar el dato canónico de `Magento` a `Magento 2` en `src/data/skills.ts` y actualizar sus consumidores en `src/data/projects.ts`: `technologies` y el `id` del filtro de proyectos.
- Renderizar las cinco categorías filtrables apiladas en la misma celda de un grid, alternando su visibilidad sin alterar la altura del contenedor.
- Agregar el CTA `Conocer mi perfil` debajo del bloque de la licenciatura, con `ActionButton`, variante `ghost`, icono `arrow-up-right` y `href="#"` provisional.
- Estilizar el rótulo `TECNOLOGÍAS PRINCIPALES` y convertir la frase descriptiva de «Otras tecnologías…» en un párrafo.
- Uniformar los iconos de tecnologías con `size-5 shrink-0`, `alt=""`, `aria-hidden="true"` y filas con `items-center`.
- Quitar `p-3.75` del contenedor de columnas de About Me y reemplazar el `<br />` entre párrafos por un contenedor `flex flex-col gap-4`.
- En `LabelSection`, renombrar la prop `titleColor` a `labelSectionColor`, actualizar sus cinco consumidores y renderizar el `subtitle` solo cuando exista.
- En `FilterButtons`, agregar `countFilterId?: T`, condicionar el badge a que exista `count` y coincida el id, y simplificar las clases redundantes de los estados activo e inactivo.
- En `ProjectGrid`, pasar `countFilterId="Todos"` para conservar el conteo actual.
- Hacer que `AboutMeSections` importe `skills` y `skillCategories` directamente y eliminar sus props de `App.tsx`.
- Eliminar la rama muerta de `activeFilter === "all"` y tipar el estado activo para excluir `"all"`.
- Verificar con `npm run lint`, `npm run build` y revisión manual en navegador.

**Fuera de alcance (para especificaciones futuras):**

- Configurar React Router o crear la página de perfil; `href="#"` queda provisional.
- Modificar cualquier texto, título, párrafo, label, bloque de licenciatura o la frase descriptiva de tecnologías.
- Agregar, quitar o recategorizar tecnologías, o cambiar la lista de categorías.
- Agregar un filtro «Todos» en About Me o modificar el filtrado por categoría actual.
- Implementar transiciones o animaciones al cambiar de filtro.
- Cambiar el comportamiento o los datos de Proyectos más allá del renombrado `Magento 2` y `countFilterId`.
- Rediseñar otras secciones más allá del renombrado de prop y el `subtitle` condicional de `LabelSection`, y de la simplificación de clases de `FilterButtons`.
- Cambiar `ButtonPrimary`, `ButtonSecondary`, `ActionButton` o sus usos en Hero, Career Journey y Certifications.
- Persistencia, backend, dependencias nuevas, pruebas automatizadas o framework de tests.

## Modelo de datos

Esta funcionalidad no introduce persistencia ni nuevas estructuras de datos persistidas. Modifica datos estáticos existentes y contratos de componentes.

Cambios en `src/data/skills.ts`:

```ts
export interface skill {
  id: number;
  name: string;
  image: string;
  featured: boolean;
  category: SkillCategoryId;
}

// featured: true solo para ids 1 React, 2 JavaScript, 3 TypeScript,
// 4 Magento 2, 5 Tailwind CSS y 6 Git.
// featured: false para GitHub (26), GitLab (27) y Figma (32).
```

El ítem con `id: 4` cambia a `name: "Magento 2"`. `SkillName` y `Skill` derivan del arreglo, por lo que el tipo se actualiza automáticamente.

Cambios en `src/data/projects.ts`:

```ts
export const filters = [
  { id: "Todos", label: "Todos" },
  { id: "React", label: "React" },
  { id: "Magento 2", label: "Magento 2" },
  { id: "JavaScript", label: "JavaScript" },
  { id: "Python", label: "Python" },
] as const;

// En technologies, "Magento" se reemplaza por "Magento 2".
// Las descripciones en prosa que mencionan Magento se conservan sin cambios.
```

Tipo local del filtro activo en `AboutMeSections`:

```ts
type ActiveSkillCategory = Exclude<SkillCategoryId, "all">;
```

Categorías filtrables resultantes y cantidad de tecnologías no destacadas:

- `interfaces`: 7.
- `plataformas`: 2.
- `backend-datos`: 10.
- `flujo-trabajo`: 6.
- `diseno`: 4.

Contratos de componentes:

```ts
interface LabelSectionProps {
  numberSection: string;
  labelSection: string;
  labelColor: string;
  title: ReactNode;
  labelSectionColor: string;
  subtitle?: string;
  action?: ReactNode;
}

interface FilterButtonsProps<T extends string> {
  filters: readonly (T | FilterOption<T>)[];
  activeFilter: T;
  images?: Record<string, string>;
  onChange: (filter: T) => void;
  count?: number;
  countFilterId?: T;
  ariaLabel?: string;
  iconClassName?: string;
}
```

- `AboutMeSections` no recibe props.
- `ActionButton` conserva su contrato actual; se reutiliza con `label="Conocer mi perfil"`, `href="#"`, `icon="arrow-up-right"` y `variant="ghost"`.
- `FilterButtons` muestra el badge solo cuando `count !== undefined` y `id === countFilterId`.

## Plan de implementación

1. **Corregir los datos de tecnologías y la compatibilidad con Proyectos.** En `src/data/skills.ts`, cambiar `name` de Magento a `"Magento 2"` y pasar `featured: false` en GitHub, GitLab y Figma. En `src/data/projects.ts`, reemplazar `"Magento"` por `"Magento 2"` en `technologies` y en el `id` del filtro, sin tocar las descripciones en prosa. Prueba manual: la sección de proyectos sigue filtrando con `Magento 2`, muestra sus proyectos y los iconos de tecnologías correspondientes.

2. **Actualizar `FilterButtons` y `ProjectGrid`.** Agregar `countFilterId?: T` a `FilterButtonsProps`, renderizar el badge solo con `count !== undefined && id === countFilterId` y simplificar las clases redundantes de estado sin cambiar el resultado visual. En `ProjectGrid`, pasar `countFilterId="Todos"`. Prueba manual: el badge de conteo aparece en `Todos` de Proyectos y no aparece en About Me.

3. **Corregir `LabelSection` y actualizar sus consumidores.** Renombrar `titleColor` a `labelSectionColor` en `LabelSection` y en About Me, Projects, Career Journey, Certifications y Footer. Renderizar el `<p>` del `subtitle` solo cuando exista. Prueba manual: las cinco secciones conservan sus colores y las que no tienen subtítulo eliminan el espacio extra.

4. **Reestructurar el filtrado de About Me y eliminar las props.** En `AboutMeSections`, importar `skills` y `skillCategories` directamente, eliminar la interfaz de props y quitar `skills` y `skillCategories` de la llamada en `App.tsx`. Tipar el estado con `Exclude<SkillCategoryId, "all">`, eliminar `filteredSkills` y la rama `activeFilter === "all"`. Renderizar un contenedor `grid` con un panel por categoría filtrable, cada uno en `col-start-1 row-start-1`, con su propio `grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`; el panel activo usa `visible opacity-100` y los inactivos `invisible opacity-0 pointer-events-none` con `aria-hidden="true"`. Prueba manual: cada filtro muestra su categoría y los paneles ocultos no son visibles ni accesibles.

5. **Ajustar presentación, semántica, accesibilidad y CTA de About Me.** Dar al `<h3>` `TECNOLOGÍAS PRINCIPALES` las clases `font-mono text-xs uppercase tracking-wide text-secondary-text`. Convertir la frase de «Otras tecnologías…» en `<p className="text-secondary-text">` conservando su texto exacto. Aplicar `className="size-5 shrink-0"`, `alt=""` y `aria-hidden="true"` a los `<img>` de tecnologías destacadas y filtradas, y agregar `items-center` a las filas filtradas. Quitar `p-3.75` del contenedor de columnas y envolver los dos párrafos en un `<div className="flex flex-col gap-4">` eliminando el `<br />`. Agregar debajo del bloque de la licenciatura el `ActionButton` `Conocer mi perfil` con `ghost`, `arrow-up-right`, `href="#"` y separación superior. Prueba manual: la columna izquierda alinea con el label y el título, el CTA aparece debajo de la licenciatura y los iconos se ven uniformes.

## Criterios de aceptación

- [ ] `npm run lint` finaliza sin errores.
- [ ] `npm run build` finaliza sin errores de TypeScript ni de Vite.
- [ ] El título `Desarrollo, aprendizaje y evolución`, el label `UN POCO SOBRE MI`, los dos párrafos, el bloque de la licenciatura y la frase de «Otras tecnologías…» conservan su texto original.
- [ ] La sección muestra exactamente seis tecnologías principales: React, JavaScript, TypeScript, Magento 2, Tailwind CSS y Git.
- [ ] GitHub, GitLab y Figma no aparecen en tecnologías principales y sí aparecen en `Flujo de trabajo`, `Flujo de trabajo` y `Diseño` respectivamente.
- [ ] Los filtros muestran 7 tecnologías en `Interfaces`, 2 en `Plataformas`, 10 en `Backend y datos`, 6 en `Flujo de trabajo` y 4 en `Diseño`.
- [ ] El filtro `Magento 2` de Proyectos sigue funcionando y los proyectos que lo usan muestran su icono y nombre.
- [ ] No quedan referencias a `"Magento"` como identificador en `technologies` ni en el `id` de `filters`; las descripciones en prosa no fueron modificadas.
- [ ] `AboutMeSections` no recibe props y `App.tsx` no le pasa `skills` ni `skillCategories`.
- [ ] No existe la rama `activeFilter === "all"` y el estado activo no admite `"all"`.
- [ ] Las cinco categorías filtrables se renderizan como paneles apilados en la misma celda de un grid.
- [ ] Al seleccionar cada filtro, solo el panel correspondiente está visible y los otros cuatro tienen `aria-hidden="true"` y no son visibles.
- [ ] Al alternar todos los filtros en 320, 375, 768, 1024, 1280 y 1440 px, la altura del contenedor de resultados no cambia y la sección `CareerJourneySection` no se desplaza verticalmente.
- [ ] El CTA `Conocer mi perfil` es un `<a>` con `href="#"`, icono `arrow-up-right`, variante `ghost` y se ubica en la columna izquierda debajo del bloque de la licenciatura.
- [ ] El rótulo `TECNOLOGÍAS PRINCIPALES` es un `<h3>` con tipografía monoespaciada, mayúsculas, tracking amplio y color `text-secondary-text`.
- [ ] La frase de «Otras tecnologías…» es un `<p>` con color `text-secondary-text`, no un encabezado, y conserva su texto exacto.
- [ ] Todos los `<img>` de tecnologías de About Me tienen `alt=""`, `aria-hidden="true"` y `className` con `size-5 shrink-0`.
- [ ] Las filas de tecnologías filtradas usan `items-center`.
- [ ] El contenedor de columnas de About Me no tiene `p-3.75` y el borde izquierdo de su contenido coincide con el label y el título de la sección.
- [ ] La columna de información no contiene `<br />` y los párrafos se separan con un contenedor `flex flex-col gap-4`.
- [ ] `LabelSection` no renderiza ningún `<p>` de subtítulo cuando `subtitle` no existe.
- [ ] `ProjectsSection` sigue mostrando su subtítulo.
- [ ] La prop `titleColor` ya no existe en `LabelSection` ni en sus consumidores; `labelSectionColor` se usa en las cinco secciones y los colores visibles se conservan.
- [ ] `FilterButtons` recibe `countFilterId` y muestra el badge solo cuando existe `count` y el id coincide.
- [ ] El badge de conteo aparece en el filtro `Todos` de Proyectos y no aparece en About Me.
- [ ] `FilterButtons` no contiene el literal `"Todos"` hardcodeado en la condición del badge.
- [ ] Los botones de filtro conservan `type="button"`, `aria-pressed` y foco visible, y las clases redundantes fueron eliminadas sin cambiar la apariencia activa e inactiva.
- [ ] No hay scroll horizontal en 320, 375, 768, 1024, 1280 ni 1440 px.

## Decisiones

- **Sí:** apilar las cinco categorías en la misma celda del grid y alternar visibilidad. La altura queda determinada por la categoría más alta en cada breakpoint sin valores mágicos ni mantenimiento manual.
- **No:** usar `min-h` responsive calculado sobre la categoría más numerosa. Se descarta porque se rompe si cambian los datos o las columnas.
- **No:** agregar una transición animada de opacidad al cambiar de filtro. Se alterna visibilidad directamente para mantener el alcance acotado.
- **Sí:** renombrar el dato canónico a `Magento 2` y actualizar Proyectos. Elimina la duplicación entre nombre visible e identificador y deja una única fuente de verdad.
- **No:** agregar un campo `displayName` a `Skill`. Se descarta porque duplica la noción de nombre para un solo caso.
- **Sí:** renombrar `titleColor` a `labelSectionColor` y conservar los colores actuales en las cinco secciones. Corrige el nombre sin cambiar la apariencia global.
- **No:** hacer que `titleColor` pinte el `h2`. Cambiaría la apariencia de todas las secciones y obligaría a reajustar sus valores.
- **Sí:** renderizar el `subtitle` de `LabelSection` solo si existe. Elimina el espacio extra en las secciones sin subtítulo.
- **Sí:** incluir en esta spec los hallazgos de prioridad baja 7–10 y aceptar ajustes mínimos en `ProjectGrid` y `App.tsx`. Son componentes compartidos directamente relacionados con About Me.
- **Sí:** usar `countFilterId` explícito en `FilterButtons`. Reemplaza el literal `"Todos"` por un contrato reutilizable.
- **Sí:** hacer que `AboutMeSections` importe los datos directamente. Es el mismo patrón de otras secciones y elimina props duplicadas.
- **Sí:** reutilizar `ActionButton` para `Conocer mi perfil`. Ya ofrece la variante `ghost`, el icono y el foco necesarios.
- **No:** configurar React Router o páginas de perfil. El enlace queda con `href="#"` provisional.
- **No:** modificar textos, incluida la grafía `academica`. El usuario pidió conservarlos intactos.

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| El renombrado de `Magento` a `Magento 2` deja referencias sin actualizar en Proyectos. | Actualizar en el mismo paso `skills.ts`, `technologies` y el `id` de `filters`; verificar con `npm run build` y probar el filtro en la app. |
| El badge de conteo desaparece de Proyectos al hacer explícito `countFilterId`. | Pasar `countFilterId="Todos"` en `ProjectGrid` en el mismo paso y comprobar el conteo en `Todos`. |
| El renombrado de `titleColor` afecta cinco secciones. | Actualizar todos los consumidores juntos y revisar visualmente los colores de label y título en cada sección. |
| Los paneles ocultos podrían dejar de ocupar altura si se cambia `invisible` por `hidden` o `display: none`. | Usar únicamente `invisible opacity-0 pointer-events-none` y verificar que la altura y la posición de Career Journey no cambien. |
| Todos los iconos de todas las categorías se montan al mismo tiempo. | Son SVG locales pequeños; se acepta el costo. Si el conjunto crece mucho, se evaluará carga diferida en otra spec. |
| El CTA nuevo puede desbordar o comprimir contenido en móvil. | Mantener `ActionButton` con su `min-h-11`, permitir el ajuste natural y verificar 320 y 375 px sin scroll horizontal. |

## Qué NO está en esta especificación

- React Router, página de perfil o destino real del CTA `Conocer mi perfil`.
- Cambios de copy en cualquier texto de About Me.
- Nuevas tecnologías, categorías o filtro «Todos» en About Me.
- Animaciones o transiciones al cambiar de filtro.
- Cambios en Proyectos más allá de `Magento 2` y `countFilterId`.
- Rediseño de otras secciones más allá de `LabelSection` y `FilterButtons`.
- Cambios en `ButtonPrimary`, `ButtonSecondary` o `ActionButton`.
- Persistencia, backend, dependencias nuevas o pruebas automatizadas.

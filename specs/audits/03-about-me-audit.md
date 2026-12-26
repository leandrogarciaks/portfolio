# Frontend audit — Sección «Sobre mí»

> Referencia visual: captura aportada en la conversación (pendiente de guardar en `specs/audits/assets/03-about-me-reference.png` si se quiere conservar junto al resto de auditorías).

## General summary

**Scope auditado:** `src/sections/about-me/AboutMeSections.tsx` y dependencias directas: `src/components/sections/LabelSection.tsx`, `src/components/ui/FilterButtons.tsx`, `src/components/ui/ActionButton.tsx`, `src/data/skills.ts`. Se contrastó el código con la imagen de referencia aportada y con los requisitos confirmados.

**Dimensiones evaluadas:** React, TypeScript, CSS/Tailwind, Accesibilidad, Rendimiento (CLS), Responsive design, Arquitectura, Best practices y Visual design.

**Limitaciones:** la comparación visual se basa únicamente en la imagen de referencia (un viewport de escritorio); no se ejecutó la app ni se capturó la UI renderizada, y no se pudo verificar visualmente el comportamiento en otros tamaños. El CLS se diagnosticó por análisis del código.

**Decisiones y restricciones confirmadas:**

1. **Textos actuales intactos:** no se cambian título («Desarrollo, aprendizaje y evolución»), párrafos, label `"UN POCO SOBRE MI"` ni el bloque de la licenciatura.
2. **Licenciatura:** se mantiene el bloque actual de la Licenciatura en Sistemas Informáticos de la UNLa.
3. **Filtros:** se mantienen los filtros por categoría de las tecnologías trabajadas durante la trayectoria laboral.
4. **Tecnologías principales:** se toman de la referencia las seis: React, JavaScript, TypeScript, Magento 2, Tailwind CSS y Git.
5. **Botón «Conocer mi perfil»:** se agrega en la columna izquierda, debajo del bloque de la licenciatura, con icono `arrow-up-right` y `href="#"` provisional. React Router y las páginas se implementarán por separado.
6. **Bug de CLS:** al cambiar de filtro no debe producirse un salto de altura que desplace el contenido inferior.

**Conteo:** 0 críticos · 1 alto · 5 medios · 4 bajos.

## Findings

### Critical

Ninguno.

### High

#### 1. Layout shift (CLS) al cambiar de filtro en «Otras tecnologías»
- **Priority:** High
- **File and location:** `src/sections/about-me/AboutMeSections.tsx:97-107` (grid de resultados) y `:88-95` (filtros).
- **Problem:** `filteredSkills` cambia de longitud según la categoría (Interfaces 7, Plataformas 2, Backend y datos 10, Flujo de trabajo 4, Diseño 3) y el grid no reserva una altura estable. Al pulsar un filtro varía el número de filas (en `xl`, de 1 a 3 filas) y todo el contenido inferior (`CareerJourneySection`, `CertificationsSection`, footer) se desplaza.
- **Impact:** es el bug de layout shift solicitado; produce saltos visuales al usar los filtros y descoloca la lectura y el anclaje de scroll de la página. Aunque el CLS métrico excluya desplazamientos inmediatos a una interacción, el salto es claramente perceptible.
- **Recommendation:** mantener una altura estable independiente del filtro. Opciones:
  - **Recomendada:** renderizar todas las categorías apiladas en la misma celda de un CSS grid (`grid` + `col-start-1 row-start-1` para cada panel) y alternar su visibilidad con `invisible`/`opacity-0` y `aria-hidden`. Así el contenedor siempre tiene la altura de la categoría más alta en cada breakpoint, sin valores mágicos.
  - Alternativa más simple pero frágil: aplicar `min-h` responsive calculado sobre los 10 ítems de la categoría más numerosa y las columnas activas. Requiere actualizar valores manualmente si cambian los datos.

### Medium

#### 2. Las tecnologías principales no coinciden con la referencia (9 `featured` en lugar de 6)
- **Priority:** Medium
- **File and location:** `src/data/skills.ts:58-93`, `:224-268`; `src/sections/about-me/AboutMeSections.tsx:70-82`.
- **Problem:** la referencia muestra 6 tecnologías principales: **React, JavaScript, TypeScript, Magento 2, Tailwind CSS y Git**. En los datos también están marcadas con `featured: true` GitHub (`id: 26`), GitLab (`id: 27`) y Figma (`id: 32`), por lo que la sección renderiza 9 ítems y el grid `lg:grid-cols-3` forma 3 filas en lugar de 2. Además el dato se llama `"Magento"` mientras la referencia muestra `"Magento 2"`.
- **Impact:** el bloque de tecnologías principales no reproduce el contenido ni la densidad visual de la referencia; además GitHub, GitLab y Figma quedan excluidos del bloque filtrable al ser `featured`, con lo que no aparecen en «Flujo de trabajo» ni «Diseño».
- **Recommendation:** dejar `featured: true` solo en React, JavaScript, TypeScript, Magento, Tailwind CSS y Git. Al pasar GitHub, GitLab y Figma a `featured: false`, aparecerán en sus categorías correspondientes dentro de los filtros. Para el texto «Magento 2», evaluar si se muestra con una etiqueta visible distinta o si se renombra el dato teniendo en cuenta que `SkillName` se usa en `projects.ts` (`"Magento"`) y que `ProjectGrid` indexa `skillImages` por nombre.

#### 3. Falta el botón «Conocer mi perfil»
- **Priority:** Medium
- **File and location:** `src/sections/about-me/AboutMeSections.tsx:40-66` (columna izquierda).
- **Problem:** la referencia incluye «Conocer mi perfil ↗» debajo del texto y el código actual no tiene ninguna acción. El `ActionButton` existente ya soporta `label`, `icon="arrow-up-right"`, `variant="ghost"` y `href`, por lo que no hace falta un componente nuevo.
- **Impact:** falta el CTA solicitado y la composición de la columna izquierda queda incompleta respecto de la referencia.
- **Recommendation:** añadir en la columna izquierda, después del bloque de la licenciatura, un `ActionButton` con `label="Conocer mi perfil"`, `variant="ghost"`, `icon="arrow-up-right"` y `href="#"` provisional (mismo patrón que «Explorar proyectos» en `ProjectsSection.tsx:22-27`). No modificar nada para React Router; la migración a `Link` se hará cuando se creen las páginas.

#### 4. Rótulos de tecnologías sin estilos y `h3` usado como texto descriptivo
- **Priority:** Medium
- **File and location:** `src/sections/about-me/AboutMeSections.tsx:68`, `:83-86`.
- **Problem:** los dos `<h3>` («TECNOLOGÍAS PRINCIPALES» y «Otras tecnologías y herramientas con las que he trabajado…») no tienen clases, por lo que heredan el estilo por defecto del navegador. En la referencia el rótulo «TECNOLOGÍAS PRINCIPALES» es monoespaciado, pequeño, en mayúsculas y con tracking amplio, en línea con el label de `LabelSection`. El segundo `h3` es una frase descriptiva larga usada como encabezado.
- **Impact:** inconsistencia visual con la referencia y con la tipografía del proyecto; además contamina la navegación por encabezados de lectores de pantalla.
- **Recommendation:** estilizar el rótulo de tecnologías principales con `font-mono text-xs uppercase tracking-wide text-secondary-text` (o similar). Convertir la frase de «Otras tecnologías…» en un `<p>` descriptivo con estilo muted y mantener el rótulo visual de la lista. No modificar el texto de la frase.

#### 5. Iconos sin tamaño homogéneo, sin `shrink-0` y con `alt` redundante
- **Priority:** Medium
- **File and location:** `src/sections/about-me/AboutMeSections.tsx:77`, `:101-104`; SVGs en `src/assets/skills/`.
- **Problem:** los `<img>` de iconos no llevan clases de tamaño y los SVG tienen dimensiones intrínsecas distintas (`20×20` para React/JavaScript/Magento/Tailwind/Git, `19×19` para TypeScript, `16×16` para GitHub/GitLab/Figma). Además `alt={skill.name}` repite el texto visible que está al lado (`<p>{skill.name}</p>`), por lo que un lector de pantalla anuncia el nombre dos veces. La fila de la lista filtrada (`:101`) no tiene `items-center`, mientras la destacada sí (`:75`).
- **Impact:** alineación y tamaño irregular de los iconos y ruido para tecnologías asistivas.
- **Recommendation:** marcar los iconos como decorativos (`alt=""` y `aria-hidden="true"`) y fijar un tamaño consistente con `size-4 shrink-0` o `size-5 shrink-0` según el bloque; añadir `items-center` a las filas filtradas.

#### 6. Alineación de columnas y espaciado heredado de `LabelSection`
- **Priority:** Medium
- **File and location:** `src/components/sections/LabelSection.tsx:23-33`; `src/sections/about-me/AboutMeSections.tsx:40-41`, `:53`, `:60`.
- **Problem:** 
  - `LabelSection` renderiza siempre `<p className="text-base">{subtitle}</p>` aunque `subtitle` sea `undefined`; al ser hijo de un `flex flex-col gap-5`, el párrafo vacío sigue generando un gap extra (~20 px) entre el título y el contenido.
  - La prop `titleColor` no se aplica al `<h2>` del título sino al `<span>` del label (`LabelSection.tsx:24` vs `:29`), por lo que su nombre induce a error.
  - El contenedor de columnas de About Me usa `p-3.75`, desplazando el texto y las tecnologías 15 px hacia dentro respecto del label/título de la sección (en la referencia el contenido izquierdo alinea con el encabezado). Además el espaciado entre párrafos usa `<br />` en lugar de `gap` o márgenes.
- **Impact:** desalineación visible respecto de la referencia, separación vertical excesiva y un prop confuso que afecta también a otras secciones que usan `LabelSection`.
- **Recommendation:** en `LabelSection`, renderizar el `subtitle` solo si existe (o condicionar el gap) y aclarar el contrato de `labelColor`/`titleColor` (aplicar color al `h2` si es lo que sugiere el nombre, o renombrar). Quitar `p-3.75` o ajustar el padding para alinear con el encabezado y sustituir `<br />` por `flex flex-col gap-4` en la columna de texto.

### Low

#### 7. Props duplicadas y tipos inconsistentes en `AboutMeSections`
- **Priority:** Low
- **File and location:** `src/sections/about-me/AboutMeSections.tsx:3-15`; `src/data/skills.ts:48-54`, `:291`.
- **Problem:** el componente importa `skillCategories` y además lo recibe por props desde `App.tsx:17`; la interfaz se llama `AboutMeSectionsProsps` (typo) y usa `skill` en minúscula cuando `skills.ts` ya exporta `Skill`. El prop shadowea el import del módulo.
- **Impact:** acoplamiento innecesario y deuda de tipado; más ruido al mantener.
- **Recommendation:** usar el tipo `Skill` exportado, corregir el nombre a `AboutMeSectionsProps` y decidir un único origen: o el componente importa los datos directamente (como otras secciones) o los recibe por props sin importarlos también.

#### 8. Código muerto del filtro `"all"`
- **Priority:** Low
- **File and location:** `src/sections/about-me/AboutMeSections.tsx:16-24`, `:88-91`.
- **Problem:** `activeFilter` admite `"all"` y existe la rama `activeFilter === "all"`, pero `FilterButtons` recibe `skillCategories.filter((category) => category.id !== "all")`, así que ese estado nunca se activa.
- **Impact:** lógica y rama de filtrado que no se usan; confusión sobre si debería existir un chip «Todos».
- **Recommendation:** tipar el estado con un tipo que excluya `"all"` y eliminar la rama, o incluir el filtro «Todos» si se decide mostrarlo. Mantener los filtros por categoría actuales.

#### 9. Comprobación frágil del contador en `FilterButtons`
- **Priority:** Low
- **File and location:** `src/components/ui/FilterButtons.tsx:48-52`.
- **Problem:** el badge de conteo se muestra solo si `id === "Todos"`, un literal hardcodeado. En About Me los ids son `"all"`, `"interfaces"`, etc., y además no se pasa `count`, por lo que el badge nunca aparece en esta sección. El componente es genérico pero asume el esquema de ids de proyectos.
- **Impact:** limitación de reutilización del componente compartido; hoy no afecta el render de About Me, pero es una trampa al reutilizarlo.
- **Recommendation:** documentar o cambiar el contrato (por ejemplo, una prop explícita para el filtro que muestra conteo, o `id === "all"` como convención única) sin romper el uso actual en `ProjectGrid`.

#### 10. Clases redundantes en `FilterButtons`
- **Priority:** Low
- **File and location:** `src/components/ui/FilterButtons.tsx:42-46`.
- **Problem:** el estado activo repite `border` y `hover:bg-charcoal hover:text-dark-text`, y el inactivo repite `hover:border`, cuando la clase base ya incluye `border` y el estado activo ya fija fondo y color de texto.
- **Impact:** menor; ruido y duplicación de utilidades que dificultan el mantenimiento del componente compartido.
- **Recommendation:** simplificar las clases de estado manteniendo el mismo resultado visual en Proyectos y About Me.

## Correctly implemented aspects

- La sección tiene `id="sobre-mi"` y `scroll-mt-20`, coherente con la navegación por anclas.
- Los filtros usan `<button type="button">`, `aria-pressed`, `role="group"` con `aria-label` y `focus-visible` con el token de foco del proyecto.
- Los datos de la licenciatura en UNLa están presentes y se mantienen sin cambios (`AboutMeSections.tsx:60-65`).
- Uso consistente de tokens de tema (`border-border/50`, `app-container`, tipografía mono/sans) y de componentes existentes (`LabelSection`, `FilterButtons`, `ActionButton`).
- El estado del filtro está ubicado en el componente y el valor derivado `filteredSkills` se calcula sin efectos secundarios.
- Grid responsive con breakpoints progresivos (1/2/3/4 columnas).
- `ActionButton` ya ofrece la variante `ghost` con icono `arrow-up-right` y foco visible, reutilizable para «Conocer mi perfil» y para el enlace provisional `href="#"`.

## Conclusion and suggested next steps

Este documento deja fijados los criterios de auditoría para la futura spec. Orden sugerido de implementación:

1. **CLS:** dar altura estable al grid de «Otras tecnologías» al cambiar de filtro (paneles apilados en la misma celda del grid o `min-h` responsive).
2. **Datos de tecnologías:** dejar como `featured` solo React, JavaScript, TypeScript, Magento, Tailwind CSS y Git; el resto pasa al bloque filtrable; resolver la etiqueta visible «Magento 2».
3. **Botón «Conocer mi perfil»:** añadir `ActionButton` ghost con `arrow-up-right` y `href="#"` en la columna izquierda, debajo de la licenciatura.
4. **Apariencia:** estilizar rótulos de tecnologías, uniformar tamaño de iconos y `alt`, alinear columnas/espaciados y corregir el renderizado condicional de `LabelSection`.
5. **Limpieza:** tipado y props duplicadas, rama muerta de `"all"`, contrato del contador y clases redundantes en `FilterButtons`.
6. **Validación:** ejecutar `npm run lint` y `npm run build` al finalizar la implementación.

No implementar cambios de copy ni configuración de React Router en esta iteración.

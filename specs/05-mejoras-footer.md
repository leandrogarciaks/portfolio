# SPEC 05 — Mejoras del Footer y controles de contacto

> **Estado:** Aprobado
> **Depende de:** SPEC 04
> **Fecha:** 2026-12-26
> **Objetivo:** Reestructurar el Footer como landmark con layout responsive de dos columnas, contacto visible, formulario maquetado sin envío real todavía, barra inferior de copyright y botón flotante de volver arriba, corrigiendo accesibilidad, contraste, tokens y clases muertas.

## Por qué existe esta especificación

La auditoría `specs/audits/05-footer-audit.md` detectó que el Footer no funciona como pieza de contacto: el formulario hace un submit nativo que recarga la página, el layout no reproduce la captura ni se adapta a móvil, el email no está visible como enlace, el botón de subir es inerte y sin nombre accesible, y la composición concentra responsabilidades en dos archivos con clases CSS inexistentes.

Esta spec resuelve el layout, la semántica, la estética y la accesibilidad del Footer con las decisiones de producto ya confirmadas. El envío real por `mailto:` queda deliberadamente fuera de esta iteración: el formulario se maqueta y se evita la recarga nativa, pero la apertura del cliente de correo se implementará en una spec posterior.

## Alcance

**Dentro:**

- Renderizar el Footer como `<footer id="contacto" className="scroll-mt-20 bg-charcoal text-dark-text">` y moverlo en `src/App.tsx` fuera de `<main>`, después de `</main>`.
- Componer el contenido principal en un `app-container` con grid de una columna por defecto y dos columnas desde `lg` (`grid grid-cols-1 gap-10 py-12 lg:grid-cols-2 lg:gap-14 lg:py-16`).
- Colocar en la columna izquierda `ContactInfo` (label, título, descripción, email visible y `SocialLinks`) y en la derecha `ContactForm`; ambas raíces usan `min-w-0`.
- Separar los componentes confirmados: `Footer.tsx` (composición), `ContactInfo.tsx`, `ContactForm.tsx`, `Copyright.tsx` (barra inferior) y `BackToTopButton.tsx`.
- Conservar sin cambios todos los textos actuales del código: label `05 / CONTACTO`, título `¿Hablamos?`, párrafo descriptivo, labels y placeholders del formulario, nota `Se abrirá tu aplicación de correo.`, botón `Preparar mensaje` con `↗`, y copyright `© 2026 Leandro · Hecho con intención.`.
- Reemplazar el uso de `LabelSection` en el Footer por el encabezado local dentro de `ContactInfo`: label en `font-mono text-xs` con `05` en `text-lime` y el resto en `text-muted-dark`; título `¿Hablamos?` en `<h2>` con `font-mono text-4xl leading-[1.05] sm:text-5xl lg:text-6xl`, `¿` y `?` en `text-dark-text` y `Hablamos` en `text-lime`.
- Renderizar debajo del párrafo un enlace visible `garcia.leandrolucas@gmail.com` con `href={CONTACT_EMAIL_HREF}`, icono de flecha decorativo `aria-hidden="true"`, foco visible y reutilizando las constantes de `src/data/contact.ts`.
- Mantener `SocialLinks` debajo del email visible con sus tres iconos (GitHub, LinkedIn y email), sus etiquetas accesibles y sus atributos `target`/`rel`; eliminar solo la clase muerta `media-social` de `src/components/ui/SocialLinks.tsx`.
- Exportar `CONTACT_EMAIL` y `CONTACT_EMAIL_HREF` desde `src/data/contact.ts` y reutilizarlas en `socialLinks` y en el enlace visible del Footer.
- Mantener en `ContactForm` el `<form className="space-y-6">` sin `action`, con los campos actuales (`name`, `email`, `message`), sus labels asociados, `required`, `type="email"` en el email y `autoComplete="name"` / `autoComplete="email"`.
- Agregar al formulario `onSubmit={(event) => event.preventDefault()}` para impedir la recarga y la exposición de datos en la URL; no implementar todavía `mailto:` ni apertura del cliente de correo.
- Centralizar las clases compartidas de los campos en una constante local de `ContactForm.tsx` y aplicar tokens del tema: labels/placeholders/nota `text-muted-dark`, bordes `border-muted-dark/30`, foco `border-lime` + `focus-visible:outline-focus`, botón `bg-lime text-charcoal hover:bg-pale-green`.
- Convertir `Copyright` en una barra de ancho completo con borde superior `border-muted-dark/20`, `app-container` interno, `py-5` y solo el párrafo de copyright; eliminar el botón, el fragmento innecesario y el atributo `data-tsd-source`.
- Crear `BackToTopButton` como control flotante fijo `bottom-6 right-6 z-50` de al menos 44×44 px (`size-11`), visible cuando `window.scrollY > 400`, con transición de opacidad/desplazamiento, `aria-label="Volver al inicio"`, `type="button"`, icono decorativo y foco visible.
- Cuando el botón flotante está oculto, aplicar `invisible opacity-0 translate-y-2 pointer-events-none`, `tabIndex={-1}` y `aria-hidden="true"` para que no sea enfocable ni anunciado.
- Al pulsar el botón flotante, desplazar al inicio con `window.scrollTo`; usar `behavior: "auto"` cuando `prefers-reduced-motion: reduce` esté activo y `"smooth"` en caso contrario.
- Declarar `html { scroll-behavior: smooth; }` en `src/index.css` y desactivarlo con `scroll-behavior: auto` bajo `@media (prefers-reduced-motion: reduce)`.
- Eliminar las clases muertas `text-copy`, `form-content`, `copyright` y `media-social`, los colores hex `#bde85e` / `#cafa75` y la escala `neutral-*` de los archivos del Footer.
- Verificar con `npm run lint`, `npm run build` y revisión manual en 320, 375, 768, 1024, 1280 y 1440 px, con teclado y `prefers-reduced-motion` activo.

**Fuera de alcance (para especificaciones futuras):**

- Implementar el envío real del formulario con `mailto:`, `encodeURIComponent`, asunto y cuerpo, o abrir el cliente de correo.
- Agregar estados de éxito/error, mensajes de validación personalizados, reset del formulario, backend, persistencia o envío por red.
- Modificar los textos del Footer, reemplazar `¿Hablamos?` por otro título o cambiar `05 / CONTACTO`.
- Modificar `LabelSection`, `SocialLinks` más allá de quitar la clase muerta `media-social`, o los enlaces/etiquetas de `socialLinks`.
- Cambiar el Hero, el Navbar, el resto de las secciones o la numeración de secciones.
- Agregar un segundo botón de subir dentro de la barra de copyright.
- Crear nuevas estructuras de datos persistidas, nuevas dependencias o pruebas automatizadas.

## Modelo de datos

Esta funcionalidad no introduce nuevas estructuras de datos persistidas. Agrega constantes estáticas en `src/data/contact.ts` y reutiliza el modelo existente de `SocialLink`.

```ts
export const CONTACT_EMAIL = "garcia.leandrolucas@gmail.com";
export const CONTACT_EMAIL_HREF = `mailto:${CONTACT_EMAIL}`;
```

- `socialLinks` conserva su interfaz actual y su ítem `id: "email"` usa `href: CONTACT_EMAIL_HREF`.
- El enlace visible de `ContactInfo` muestra `CONTACT_EMAIL` y usa `CONTACT_EMAIL_HREF` como `href`.
- `Footer`, `ContactInfo`, `ContactForm`, `Copyright` y `BackToTopButton` no reciben props.
- `ContactForm` no usa estado ni refs; el único comportamiento es `event.preventDefault()` en `onSubmit`.
- `BackToTopButton` usa un estado local booleano `isVisible` y un efecto con listener de `scroll` sobre `window`, con cleanup al desmontar.
- `SocialLinks` conserva su contrato sin props y `LabelSection` conserva su interfaz sin cambios.

## Plan de implementación

1. **Centralizar el email de contacto.** En `src/data/contact.ts`, exportar `CONTACT_EMAIL` y `CONTACT_EMAIL_HREF` y reemplazar el literal del `href` del ítem `email` de `socialLinks` por `CONTACT_EMAIL_HREF`. Prueba manual: el icono de sobre de `SocialLinks` en Hero y Footer sigue abriendo `mailto:garcia.leandrolucas@gmail.com` y el texto del email aparece una sola vez en `src/data/contact.ts`.

2. **Agregar scroll suave global y limpiar `SocialLinks`.** En `src/index.css`, declarar `html { scroll-behavior: smooth; }` y el override `@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }`. En `src/components/ui/SocialLinks.tsx`, quitar solo la clase `media-social` del contenedor. Prueba manual: los enlaces del menú desplazan suavemente a cada sección; con `prefers-reduced-motion` activo el desplazamiento es instantáneo; los iconos sociales de Hero no cambian de apariencia.

3. **Crear `ContactForm.tsx`.** Extraer el formulario actual a `src/components/footer/ContactForm.tsx`, con `space-y-6`, campos y textos intactos, `autoComplete="name"` y `autoComplete="email"`, una constante local para las clases de campos con tokens (`border-muted-dark/30`, `text-dark-text`, `placeholder:text-muted-dark`, `focus:border-lime` y `focus-visible:outline-focus`), labels y nota en `text-muted-dark`, y botón `type="submit"` en `bg-lime text-charcoal hover:bg-pale-green` con foco visible. Agregar `onSubmit={(event) => event.preventDefault()}`. Importarlo en `Footer.tsx` reemplazando el bloque inline del formulario. Prueba manual: el formulario se ve con los estilos pedidos, la validación nativa sigue actuando y al enviar datos válidos la página no recarga ni agrega query string.

4. **Crear `ContactInfo.tsx`.** En `src/components/footer/ContactInfo.tsx`, renderizar el label `05 / CONTACTO` con la estética de `LabelSection`, el `<h2>` `¿Hablamos?` con la escala monoespaciada y `Hablamos` en `text-lime`, el párrafo descriptivo actual, el enlace visible `mailto:` con el email exacto y flecha decorativa, y `<SocialLinks />` debajo. Reemplazar en `Footer.tsx` el `LabelSection`, el bloque `text-copy` y el `SocialLinks` inferior por `<ContactInfo />`. Prueba manual: se ven todos los textos sin cambios, el email es legible y clickeable, el acento lima queda solo en `Hablamos`, y `LabelSection` sigue usándose sin cambios en las demás secciones.

5. **Recomponer el layout y la semántica del Footer.** En `src/components/footer/Footer.tsx`, envolver todo en `<footer id="contacto" className="scroll-mt-20 bg-charcoal text-dark-text">`, con `<div className="app-container grid grid-cols-1 gap-10 py-12 lg:grid-cols-2 lg:gap-14 lg:py-16">` para `<ContactInfo />` y `<ContactForm />`, y `<Copyright />` debajo. En `src/App.tsx`, quitar `<Footer />` de dentro de `<main>` y renderizarlo después de `</main>`. Prueba manual: en escritorio (≥1024 px) hay dos columnas con contacto a la izquierda y formulario a la derecha; por debajo de `lg` se apilan; el landmark `footer`/`contentinfo` existe fuera de `main`; el ancla `#contacto` conserva el offset de `scroll-mt-20`.

6. **Convertir `Copyright.tsx` en la barra inferior.** Reemplazar su contenido por `<div className="border-t border-muted-dark/20"><div className="app-container py-5"><p className="font-mono text-xs text-muted-dark">© 2026 Leandro · Hecho con intención.</p></div></div>`, eliminando el botón, el fragmento y `data-tsd-source`. Prueba manual: la barra ocupa todo el ancho con borde superior y solo muestra el texto de copyright; ya no existe ningún botón de subir dentro de la barra.

7. **Crear y montar `BackToTopButton.tsx`.** Implementar en `src/components/footer/BackToTopButton.tsx` el estado `isVisible` con `window.scrollY > 400`, listener de `scroll` pasivo y cleanup; renderizar un `<button type="button" aria-label="Volver al inicio">` fijo en `bottom-6 right-6 z-50` con `size-11`, icono de flecha decorativo, foco visible y las clases de ocultamiento/accesibilidad definidas en el alcance. Al hacer click, usar `window.matchMedia("(prefers-reduced-motion: reduce)").matches` para elegir `behavior: "auto"` o `"smooth"` en `window.scrollTo({ top: 0 })`. Renderizarlo en `Footer.tsx` después de `<Copyright />`. Prueba manual: en el tope no se ve ni se enfoca con Tab; tras superar 400 px aparece con transición; al pulsarlo vuelve al inicio; con movimiento reducido el retorno es instantáneo; su foco es visible y el área táctil mide al menos 44×44 px.

## Criterios de aceptación

- [ ] `npm run lint` finaliza sin errores.
- [ ] `npm run build` finaliza sin errores de TypeScript ni de Vite.
- [ ] El Footer es un `<footer id="contacto">` con `scroll-mt-20` y se renderiza en `App.tsx` después de `</main>`.
- [ ] No existe un `<div id="contacto">` en `Footer.tsx`.
- [ ] En 320, 375 y 768 px el Footer apila `ContactInfo` y `ContactForm` en ese orden, sin scroll horizontal (`scrollWidth <= innerWidth`).
- [ ] En 1024, 1280 y 1440 px el Footer muestra dos columnas, con `ContactInfo` a la izquierda y `ContactForm` a la derecha.
- [ ] Ambas columnas usan `min-w-0` y no generan desborde horizontal en ninguno de los anchos verificados.
- [ ] El label visible es `05 / CONTACTO`, con `05` en `text-lime` y el resto en `text-muted-dark`.
- [ ] El título visible es exactamente `¿Hablamos?`, es un `<h2>` con `font-mono` y escala `text-4xl sm:text-5xl lg:text-6xl`.
- [ ] `Hablamos` está en `text-lime` y `¿` / `?` en `text-dark-text`.
- [ ] El párrafo descriptivo conserva exactamente su texto actual.
- [ ] Los labels `Tu nombre`, `Tu email`, `Tu mensaje`, los placeholders actuales, la nota `Se abrirá tu aplicación de correo.` y el botón `Preparar mensaje` con `↗` conservan su texto exacto.
- [ ] El copyright visible es exactamente `© 2026 Leandro · Hecho con intención.`.
- [ ] `Footer.tsx` ya no importa ni renderiza `LabelSection`.
- [ ] `src/data/contact.ts` exporta `CONTACT_EMAIL` y `CONTACT_EMAIL_HREF`, y el literal `garcia.leandrolucas@gmail.com` no está duplicado en componentes.
- [ ] El enlace visible del email tiene `href="mailto:garcia.leandrolucas@gmail.com"`, muestra `garcia.leandrolucas@gmail.com` como texto y su icono de flecha tiene `aria-hidden="true"`.
- [ ] `SocialLinks` conserva tres enlaces (GitHub, LinkedIn y email), sus etiquetas accesibles y `target`/`rel` en los externos.
- [ ] `SocialLinks.tsx` no contiene la clase `media-social` y los iconos sociales de Hero no cambiaron visualmente.
- [ ] `ContactForm` contiene los campos `name`, `email` y `message` con labels asociados, `required`, `type="email"` en el email y `autoComplete="name"` / `autoComplete="email"`.
- [ ] El formulario no tiene `action` y su `onSubmit` ejecuta únicamente `event.preventDefault()`.
- [ ] Al pulsar `Preparar mensaje` con datos válidos no hay recarga de página, no cambia la URL, no se agrega query string y no se abre el cliente de correo.
- [ ] `ContactForm.tsx` no contiene `mailto:`, `window.location`, `useState` ni `useEffect`.
- [ ] Las clases compartidas de los campos están centralizadas en una constante local y no se repiten tres veces literalmente.
- [ ] Los archivos del Footer no contienen los hex `#bde85e` ni `#cafa75` ni clases `text-neutral-*`, `border-neutral-*` o `placeholder:text-neutral-*`.
- [ ] Labels, placeholders y nota usan `text-muted-dark`; el botón usa `bg-lime text-charcoal hover:bg-pale-green` y el foco usa `outline-focus`.
- [ ] No existen las clases `text-copy`, `form-content`, `copyright` ni `media-social` en los archivos del Footer.
- [ ] `Copyright.tsx` renderiza una barra de ancho completo con borde superior `border-muted-dark/20` y solo el párrafo de copyright.
- [ ] `Copyright.tsx` no contiene `<button>`, fragmentos innecesarios ni `data-tsd-source`.
- [ ] `BackToTopButton.tsx` existe en `src/components/footer/BackToTopButton.tsx` y está montado en el Footer después de `<Copyright />`.
- [ ] El botón flotante tiene `type="button"`, `aria-label="Volver al inicio"`, icono decorativo `aria-hidden="true"` y `size-11` (44×44 px).
- [ ] Con `window.scrollY <= 400` el botón está oculto, no es visible, no es enfocable por teclado y no es anunciado por lector de pantalla.
- [ ] Con `window.scrollY > 400` el botón aparece con transición y es enfocable.
- [ ] Al pulsar el botón flotante con movimiento normal se desplaza suavemente al inicio; con `prefers-reduced-motion: reduce` el desplazamiento es automático.
- [ ] El botón flotante muestra foco visible al enfocarlo con teclado.
- [ ] `src/index.css` declara `scroll-behavior: smooth` en `html` y lo cambia a `auto` bajo `prefers-reduced-motion: reduce`.
- [ ] Al activar `prefers-reduced-motion: reduce`, los enlaces del menú y el botón flotante no animan el scroll.
- [ ] En la revisión manual no hay superposiciones, desbordes ni saltos visuales en 320, 375, 768, 1024, 1280 y 1440 px.

## Decisiones

- **Sí:** mover el Footer fuera de `<main>` y convertirlo en `<footer id="contacto">`. Es el landmark `contentinfo` correcto y conserva el ancla y el offset de scroll.
- **Sí:** dividir en `ContactInfo`, `ContactForm`, `Copyright` y `BackToTopButton` con `Footer` como composición. Cada bloque queda con una responsabilidad clara y se evita seguir engordando `Footer.tsx`.
- **Sí:** dejar solo el botón flotante de volver arriba y eliminar el botón de la barra inferior. Evita dos controles duplicados y concentra la acción en un único componente accesible.
- **Sí:** usar umbral `window.scrollY > 400`, posición fija `bottom-6 right-6`, tamaño `size-11` y estado oculto no enfocable. El control no aparece en el primer scroll y cumple el área táctil mínima y la accesibilidad pedidas.
- **Sí:** montar el encabezado del Footer dentro de `ContactInfo` sin modificar `LabelSection`. Conserva la tipografía y el acento lima de la captura sin afectar a las demás secciones que usan el componente compartido.
- **Sí:** mantener los textos actuales del código (`05 / CONTACTO`, `¿Hablamos?`, párrafo, formulario y copyright). Las diferencias de copy con la captura ya estaban descartadas en la auditoría.
- **Sí:** aplicar en esta spec solo la maquetación y estilos del formulario, con `preventDefault()` para evitar la recarga nativa. El envío real con `mailto:` se implementará más adelante, reutilizando `CONTACT_EMAIL` y `CONTACT_EMAIL_HREF`.
- **No:** implementar ya el `mailto:` con asunto y cuerpo. El usuario decidió separar la maquetación del funcionamiento real del formulario.
- **No:** dejar el submit nativo actual. Expondría los datos en la URL y recargaría la página mientras la funcionalidad no está implementada.
- **Sí:** centralizar el email en `src/data/contact.ts` y reutilizarlo en `socialLinks`, en el enlace visible y en la futura spec del formulario. Elimina duplicaciones del dato.
- **Sí:** mostrar el email como enlace visible con flecha y mantener los tres iconos de `SocialLinks`. El usuario confirmó ambos canales.
- **Sí:** usar los tokens existentes `lime`, `muted-dark`, `focus`, `pale-green` y `charcoal`, con opacidades de `muted-dark` para bordes. Alinea el Footer con el tema sin agregar tokens nuevos.
- **Sí:** declarar `scroll-behavior: smooth` global con override por `prefers-reduced-motion`. Cubre también el botón flotante y los enlaces del menú sin lógica adicional.
- **No:** conservar las clases muertas ni los restos de herramientas externas. No tienen estilos definidos y solo agregan ruido.

## Riesgos

| Riesgo                                                                                                                                   | Mitigación                                                                                                                                                           |
| ---------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| El botón flotante oculto sigue siendo alcanzable con Tab o anunciado por lector de pantalla si solo se oculta con opacidad.              | Combinar `invisible opacity-0 pointer-events-none`, `tabIndex={-1}` y `aria-hidden="true"`, y verificarlo con teclado y lector básico.                               |
| Un cambio futuro elimina `onSubmit` y vuelve el submit nativo con recarga y datos en la URL.                                             | Mantener `event.preventDefault()` como único comportamiento y comprobar en la revisión manual que no cambian URL ni historial.                                       |
| La nota y el botón del formulario prometen una acción que todavía no se ejecuta.                                                         | Es una decisión explícita de esta iteración; se conservan los textos confirmados y la spec funcional posterior conectará `mailto:` usando las constantes ya creadas. |
| Quitar el botón de la barra inferior y dejar solo el flotante puede superponerse a contenido en móvil o tapar controles al hacer scroll. | Usar `bottom-6 right-6`, `z-50`, `size-11` y verificar en 320, 375 y 768 px; el botón solo aparece pasados 400 px.                                                   |
| Mover el Footer fuera de `<main>` puede desalinear el ancla `#contacto` de la navegación.                                                | Conservar `id="contacto"` y `scroll-mt-20`, y probar el enlace del Navbar en escritorio y móvil.                                                                     |
| Quitar `media-social` de `SocialLinks` podría afectar Hero si esa clase tuviera estilos en otro archivo.                                 | La auditoría confirmó que la clase no está definida en ningún CSS; aun así verificar visualmente Hero en escritorio y móvil.                                         |
| El scroll suave global puede afectar a usuarios que prefieren movimiento reducido.                                                       | Declarar el override `scroll-behavior: auto` en `prefers-reduced-motion: reduce` y verificar también el botón flotante con esa preferencia activa.                   |
| La rejilla de dos columnas puede comprimir el formulario o generar scroll horizontal en 1024 px.                                         | Aplicar `min-w-0` en ambas columnas, usar `gap-14` desde `lg` y revisar 1024, 1280 y 1440 px.                                                                        |

## Qué NO está en esta especificación

- El funcionamiento real del formulario con `mailto:`, `encodeURIComponent`, asunto, cuerpo o apertura del cliente de correo.
- Estados de éxito/error, validaciones personalizadas, reset del formulario, backend, persistencia o envío por red.
- Cambios de copy en el Footer, en el título `¿Hablamos?`, en el label `05 / CONTACTO`, en el párrafo, en el formulario o en el copyright.
- Cambios en `LabelSection`, en el comportamiento o datos de `SocialLinks` más allá de quitar `media-social`, o en `socialLinks`.
- Cambios en Hero, Navbar u otras secciones.
- Un segundo botón de subir dentro de la barra inferior.
- Nuevas dependencias, estructuras de datos persistidas o pruebas automatizadas.

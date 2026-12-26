# Frontend audit — Footer y controles asociados

![Referencia del Footer y controles de contacto](./assets/05-footer-reference.png)

> **Referencia visual:** `specs/audits/assets/05-footer-reference.png` (captura de escritorio).
> **Restricciones confirmadas:** se mantienen los textos actuales del código; el email de contacto es `garcia.leandrolucas@gmail.com`. Las diferencias de copy entre la captura y el código no se reportan como defectos.

## General summary

**Scope auditado:** `src/components/footer/Footer.tsx` y `src/components/footer/Copyright.tsx`; archivos de apoyo directamente involucrados: `src/data/contact.ts`, `src/components/ui/SocialLinks.tsx`, `src/components/sections/LabelSection.tsx`, `src/App.tsx`, `src/data/navigation.ts`, `src/components/navbar/DesktopMenu.tsx`, `src/components/navbar/MobileMenu.tsx` y `src/index.css`.

**Dimensiones evaluadas:** React, TypeScript, CSS/Tailwind, Accesibilidad, Rendimiento, Responsive design, Arquitectura, Best practices y Visual design.

**Limitaciones:** la comparación visual se basa en la captura de escritorio adjunta y en la lectura del código; no se ejecutó la aplicación ni se observó la UI renderizada. El comportamiento móvil y tablet se deduce de las clases existentes. La captura representa un único viewport.

**Conteo:** 1 crítico · 3 altos · 5 medios · 1 bajo.

**Evaluación general:** la base semántica del formulario y `SocialLinks` es correcta, pero el Footer no funciona como pieza de contacto: el formulario no prepara ningún correo, la composición no reproduce la captura ni tiene un layout responsive operativo, el email solicitado no está visible como enlace y el botón de subir es un control inerte dentro del copyright. Además, la estructura concentra demasiadas responsabilidades en dos archivos y deja clases sin efecto.

---

## Findings

### Critical

#### 1. El formulario no prepara ningún mensaje y el envío nativo recarga la página
- **Priority:** Critical
- **File and location:** `src/components/footer/Footer.tsx:26-93`, botón en `Footer.tsx:85-91`, nota en `Footer.tsx:81-83`.
- **Problem:** el `<form>` no tiene `action` ni `onSubmit`, y el botón es `type="submit"`. Al pulsarlo se ejecuta el envío nativo: la página navega a la misma URL con los campos como query string. No se abre la aplicación de correo ni se prepara mensaje alguno, a pesar de que la nota visible indica «Se abrirá tu aplicación de correo.».
- **Impact:** la acción principal del Footer no cumple su función. El usuario pierde el mensaje y sus datos personales quedan expuestos en la URL y en el historial del navegador.
- **Recommendation:** interceptar el submit, leer los valores del formulario y abrir un enlace `mailto:` dirigido a `garcia.leandrolucas@gmail.com`, con asunto y cuerpo codificados mediante `encodeURIComponent` e incluyendo nombre, email y mensaje. Mantener las validaciones nativas (`required`, `type="email"`), agregar `autoComplete="name"` y `autoComplete="email"`, y tomar el destinatario de una única constante de contacto para evitar duplicaciones.

---

### High

#### 2. La composición no reproduce la captura y el layout responsive no está definido
- **Priority:** High
- **File and location:** `src/components/footer/Footer.tsx:8-98`, `src/components/footer/Copyright.tsx:4-25`, `src/components/ui/SocialLinks.tsx:33`, `src/index.css:1-68`.
- **Problem:**
  - El bloque principal es un `flex` sin `flex-col`, sin breakpoints, sin `gap` y sin columnas definidas; en móvil y tablet mantiene los dos bloques en fila.
  - Las clases `text-copy`, `form-content`, `copyright` y `media-social` no están definidas en ningún CSS del proyecto: `index.css` es la única hoja y no contiene esas reglas. Por lo tanto, no aportan layout, ancho, separación ni alineación.
  - `SocialLinks` se renderiza fuera de la columna izquierda, debajo de todo el bloque, cuando en la captura pertenece al bloque de contacto izquierdo.
  - `Copyright` se renderiza como texto y botón apilados, sin barra inferior, separador ni distribución horizontal; la captura muestra una barra con borde superior y contenido alineado.
- **Impact:** la jerarquía y proporciones cambian por completo respecto del diseño pedido. En anchos reducidos el formulario y el texto comparten una fila sin espacio garantizado, con riesgo de compresión, solapamiento o desbordamiento horizontal. La ausencia de estilos efectivos hace que el resultado dependa del contenido y del viewport.
- **Recommendation:** recomponer el Footer con una grilla real de dos columnas en escritorio y apilado en móvil: columna izquierda con etiqueta, título, descripción, email y redes; columna derecha con el formulario; debajo, una barra inferior de ancho completo con borde superior, copyright y el control que corresponda. Usar `min-w-0` en las columnas para evitar desbordes y eliminar las clases muertas en lugar de conservarlas sin definición.

#### 3. Falta el enlace visible al email solicitado
- **Priority:** High
- **File and location:** `src/components/footer/Footer.tsx:8-98`, `src/data/contact.ts:10-29`, `src/components/ui/SocialLinks.tsx:31-60`.
- **Problem:** el email `garcia.leandrolucas@gmail.com` existe únicamente en el `href` del icono de sobre dentro de `socialLinks`. El Footer no muestra la dirección como texto enlazado, a diferencia de la captura, donde el email aparece como CTA visible con icono de flecha. El texto de ejemplo de la captura no debe usarse; el email correcto es el ya indicado.
- **Impact:** el usuario no puede leer ni copiar la dirección de contacto y el canal principal queda poco descubrible. Si el email se agrega directamente en el Footer, también se duplicaría el dato en varios archivos y aumentaría el riesgo de inconsistencias.
- **Recommendation:** centralizar el email en una constante exportada desde `src/data/contact.ts`, reutilizarla en `socialLinks`, en el nuevo enlace visible y en el futuro envío del formulario. Renderizar el enlace visible con `href="mailto:..."` y un icono decorativo, manteniendo el texto exacto del correo solicitado.

#### 4. El botón de subir es inerte, no tiene nombre accesible ni comportamiento flotante
- **Priority:** High
- **File and location:** `src/components/footer/Copyright.tsx:4-25`, `src/components/footer/Footer.tsx:97`, `src/index.css`.
- **Problem:** el `<button>` de la flecha no tiene `type`, `onClick`, `aria-label` ni otro texto accesible; su único contenido es un SVG con `aria-hidden="true"`. No existe lógica de scroll ni de visibilidad, y el control solo aparece al final del documento dentro del copyright. No hay implementación del botón flotante solicitado ni de un umbral de aparición.
- **Impact:** el control no hace nada al pulsarlo, los lectores de pantalla anuncian un botón sin nombre y el usuario no dispone del acceso rápido de regreso tras hacer scroll.
- **Recommendation:** crear un componente dedicado de «volver arriba», independiente de `Copyright`, con `type="button"`, etiqueta accesible como «Volver al inicio», posición fija, umbral de scroll definido y aparición/ocultamiento con transición. Cuando esté oculto no debe ser enfocable; el área táctil debe ser de al menos 44×44 px y el foco debe ser visible. Respetar `prefers-reduced-motion` y decidir si el botón de la barra inferior se elimina o se conserva con su propia acción, evitando dos controles duplicados.

---

### Medium

#### 5. Responsabilidades mezcladas entre `Footer` y `Copyright`
- **Priority:** Medium
- **File and location:** `src/components/footer/Footer.tsx:5-102`, `src/components/footer/Copyright.tsx:1-28`.
- **Problem:** `Footer` concentra la composición general, el encabezado, el texto descriptivo, el formulario completo con sus tres campos y clases repetidas, las redes y el copyright. `Copyright` mezcla el texto legal con un control de navegación. El formulario no tiene un componente dueño de su comportamiento y el botón de subir no tiene un componente dueño de su lógica.
- **Impact:** el archivo es difícil de leer y mantener; incorporar el envío por email y el estado de scroll va a seguir engordando un componente de layout. También se dificulta reutilizar o probar cada bloque por separado.
- **Recommendation:** separar por responsabilidad real: un `Footer` de composición, un bloque de información de contacto (etiqueta, título, descripción, email y redes), un `ContactForm` dueño del envío, una barra inferior para copyright y un `BackToTopButton` independiente. Mantener los datos en `src/data/contact.ts` y reutilizar `LabelSection` y `SocialLinks` donde corresponda, sin crear abstracciones adicionales que no resuelvan un problema concreto.

#### 6. El encabezado del Footer no tiene la jerarquía tipográfica de la captura
- **Priority:** Medium
- **File and location:** `src/components/footer/Footer.tsx:10-16`, `src/components/sections/LabelSection.tsx:23-31`.
- **Problem:** el Footer reutiliza `LabelSection` tal cual, que renderiza un `<h2>` con `text-3xl` fijo y una fila preparada para título y acción. La captura muestra un titular de mayor escala, con tratamiento monoespaciado, mayor contraste de tamaño respecto de la etiqueta y un acento en lima sobre una parte del título existente. No se propone cambiar el texto «¿Hablamos?» por el de la captura.
- **Impact:** el bloque se percibe como una sección genérica más y se pierde la jerarquía visual que distingue al Footer como cierre de la página.
- **Recommendation:** incorporar una variante específica para el encabezado del Footer o un componente local que conserve el `<h2>` y el texto actual, pero aplique una escala responsive mayor, tipografía monoespaciada y el acento lima sobre una parte del título existente. Evitar modificar el layout de `LabelSection` para el resto de las secciones.

#### 7. Placeholders y nota del formulario no alcanzan contraste AA
- **Priority:** Medium
- **File and location:** `src/components/footer/Footer.tsx:41,58,76` (placeholders) y `Footer.tsx:81` (nota «Se abrirá tu aplicación de correo.»).
- **Problem:** los placeholders y la nota usan `text-neutral-500` sobre `bg-charcoal`. El contraste calculado es aproximadamente **3,9:1**, por debajo del mínimo WCAG AA de 4,5:1 para texto normal. Los labels usan `text-neutral-400` y no presentan este problema.
- **Impact:** personas con baja visión o condiciones de contraste reducido pueden tener dificultad para leer las ayudas de los campos y la explicación de qué hará el botón.
- **Recommendation:** usar el token `text-muted-dark` (`oklch(0.69 0.008 120)`, aproximadamente 6,7:1 sobre `charcoal`) para la nota y los placeholders, o crear un token equivalente. Mantener la jerarquía mediante tamaño y peso, no reduciendo el contraste por debajo de AA.

#### 8. Falta el scroll suave global para las anclas del menú
- **Priority:** Medium
- **File and location:** `src/index.css:1-68`, enlaces en `src/components/navbar/DesktopMenu.tsx:13-16` y `src/components/navbar/MobileMenu.tsx:171-175`.
- **Problem:** `index.css` no declara `scroll-behavior: smooth` sobre `html`. Los enlaces del menú apuntan correctamente a `#inicio`, `#sobre-mi`, `#proyectos`, `#experiencia` y `#contacto`, y las secciones usan `scroll-mt-20`, pero la navegación salta de forma instantánea.
- **Impact:** no se cumple el comportamiento solicitado y la transición entre secciones resulta abrupta.
- **Recommendation:** declarar `scroll-behavior: smooth` en `html` dentro de `index.css` y desactivarlo con `scroll-behavior: auto` bajo `@media (prefers-reduced-motion: reduce)`. Si el botón de subir usa desplazamiento por JavaScript, debe respetar la misma preferencia o delegar en el comportamiento CSS para no forzar animación a usuarios que la reducen.

#### 9. El Footer no es un landmark y está dentro de `<main>`
- **Priority:** Medium
- **File and location:** `src/components/footer/Footer.tsx:8`, `src/App.tsx:12-18`.
- **Problem:** el contenedor raíz del Footer es un `<div id="contacto">` y se renderiza dentro de `<main>`. No existe un elemento `<footer>` ni, por lo tanto, el landmark `contentinfo`.
- **Impact:** los usuarios de lectores de pantalla pierden una referencia estructural útil para saltar al pie de página; el contenido de copyright y contacto queda incluido semánticamente en el contenido principal.
- **Recommendation:** renderizar el componente como `<footer id="contacto" className="scroll-mt-20 ...">` y montarlo después de `</main>` en `App.tsx`, conservando el `id` y el margen de desplazamiento para la navegación por anclas.

---

### Low

#### 10. Colores hardcodeados, clases repetidas y restos de herramientas externas
- **Priority:** Low
- **File and location:** `src/components/footer/Footer.tsx:41,58,76,85-90`, `Footer.tsx:7,100`, `src/components/footer/Copyright.tsx:3,19,27`.
- **Problem:** los bordes de foco usan `#bde85e`, el botón usa `#bde85e` y `#cafa75`, y los textos auxiliares usan la escala `neutral-*` en lugar de los tokens del tema. Las clases de los campos se repiten tres veces. Además, el SVG de `Copyright` conserva un atributo `data-tsd-source` con una ruta ajena al proyecto, y ambos componentes envuelven su único nodo raíz en fragmentos innecesarios.
- **Impact:** los colores pueden desviarse del tema al ajustar tokens; la repetición dificulta mantener consistencia y los restos de herramientas externas agregan ruido sin funcionalidad.
- **Recommendation:** reemplazar los colores hardcodeados por tokens del tema (`lime`, `muted-dark`, `focus` o el token que corresponda) y centralizar las clases compartidas de campos en una constante o subcomponente pequeño si reduce la duplicación. Eliminar `data-tsd-source` y los fragmentos innecesarios.

---

## Correctly implemented aspects

- `src/data/contact.ts` ya contiene el `mailto:garcia.leandrolucas@gmail.com` correcto dentro de `socialLinks`.
- El formulario tiene labels asociados mediante `htmlFor`/`id`, `name`, `required`, `type="email"` y un `<textarea>` correctamente etiquetado.
- `SocialLinks` es dirigido por datos, tiene nombres accesibles descriptivos, `target="_blank"` y `rel="noopener noreferrer"` solo para enlaces externos, y foco visible.
- La sección conserva `id="contacto"` y `scroll-mt-20`; el destino `#inicio` existe en Hero y los enlaces del menú usan anclas nativas.
- El label del Footer usa `text-lime` y `text-muted-dark` sobre `bg-charcoal`, una combinación con contraste suficiente.
- El Footer actual es estático y no introduce estado innecesario, `any`, `console.log` ni renderizados costosos.
- El tema ya dispone de tokens para `charcoal`, `lime`, `muted-dark`, `focus` y `dark-text`, suficientes para alinear el Footer con el sistema visual existente.
- No se detectaron problemas de rendimiento relevantes en el alcance actual.

---

## Conclusion and suggested next steps

El Footer necesita una reestructuración antes de considerarse terminado: hoy el formulario no funciona, la composición no sigue la captura, el email no está visible y el control de subir no cumple ninguna función. La buena noticia es que los datos, el sistema de tokens y componentes como `SocialLinks` y las anclas ya existen y pueden reutilizarse.

Orden sugerido antes de implementar una spec:

1. **Definir decisiones de producto:** si el botón de la barra inferior se mueve al control flotante o se conservan ambos; cuál será el umbral de aparición; y confirmar que la barra inferior mantiene únicamente los textos actuales del código.
2. **Reestructurar el layout:** dos columnas en escritorio y apilado en móvil, con el email y las redes en la columna izquierda, formulario a la derecha y barra inferior separada.
3. **Implementar el envío por email** con `mailto:` codificado, usando una única constante para `garcia.leandrolucas@gmail.com`.
4. **Separar componentes:** información de contacto, formulario, barra inferior y botón flotante de subir.
5. **Agregar scroll suave global** con respeto por `prefers-reduced-motion` y el botón flotante con etiqueta accesible y umbral.
6. **Corregir accesibilidad y limpieza:** landmark `<footer>`, contraste de placeholders/nota, tokens de color, `autoComplete` y eliminación de restos.
7. **Validar manualmente** en 320, 375, 768, 1024 y 1440 px, con teclado, lector de pantalla básico, `prefers-reduced-motion` activo y apertura real del cliente de correo, además de `npm run lint` y `npm run build`.

Este informe no modifica archivos de aplicación ni implementa los cambios; queda como base para una futura especificación de implementación.

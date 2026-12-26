# SPEC 01 — Mejoras de Header y Hero

> **Estado:** Aprobado
> **Depende de:** Ninguna
> **Fecha:** 2026-12-23
> **Objetivo:** Alinear el Header y el Hero con la referencia visual y resolver sus fallas de navegación, tipografía, accesibilidad y responsividad sin agregar textos nuevos.

## Por qué existe esta especificación

El Header y el Hero concentran problemas funcionales —anclas inexistentes, fuentes que no cargan, llamados a la acción sin acción— y desvíos visuales respecto de la referencia. Esta spec fija las decisiones para corregirlos y dejar componentes reutilizables, sin extender el trabajo a otras secciones.

## Alcance

**Dentro:**

- Corregir las rutas de `@font-face` en `src/index.css` para que carguen `JetBrainsMono.ttf` y `WorkSans.ttf`.
- Eliminar el fondo animado: borrar `src/components/FieldCanvas.tsx`, su configuración y uso en `HeroSections`, y la clase `.hero-background`.
- Eliminar el botón “Un poco de lo que hago” y el separador duplicado de la barra inferior del Hero.
- Asignar `id` y margen de desplazamiento a las secciones destino de la navegación: Hero (`inicio`), Projects (`proyectos`), About Me (`sobre-mi`), Career Journey (`experiencia`) y Footer (`contacto`).
- Corregir el label de navegación “Sobre mi” a “Sobre mí”. El enlace “Contacto” apunta al footer.
- Rehacer el Header con un contenedor centrado compartido, logo `Leandro.dev` enlazado a `#inicio`, `.dev` en lima y enlaces con hover y foco visibles.
- Rehacer el Hero con composición mobile first de una columna y dos columnas desde `lg`: saludo separado del `h1`, titular `Frontend` / `Developer_`, párrafo y botones en la columna derecha, y barra inferior con un único separador.
- Actualizar `SocialLinks` con URLs reales, nombres accesibles, atributos de enlace externo y área táctil ampliada.
- Refactorizar `ButtonPrimary` y `ButtonSecondary` para que sean reutilizables, compartan geometría y foco, y no tengan el destino del CV acoplado.
- Mejorar la accesibilidad del menú móvil: atributos ARIA, foco inicial en el botón de cierre, cierre con Escape, retorno de foco, bloqueo total de scroll y cierre al elegir un enlace.
- Actualizar `index.html`: `lang="es"` y título descriptivo.
- Limpiar código y estilos muertos dentro del área auditada.

**Ajustes de compatibilidad incluidos:**

- `SocialLinks` también se usa en `Footer`; heredará las mejoras de accesibilidad y URLs.
- `ButtonSecondary` también se usa en `CareerJourneySection` y `CertificationsItem`; se actualizan sus llamadas para mantener el build y la legibilidad en fondos claros y oscuros.
- En `CertificationsItem`, “Ver certificado” deja de descargar el CV: con `certificateUrl` nulo se muestra como texto deshabilitado sin enlace.

**Fuera de alcance (para especificaciones futuras):**

- Agregar el CTA “Hablemos” o cualquier texto, enlace o ítem de navegación nuevo, como “Certificados”.
- Modificar los textos actuales del Hero o de los proyectos.
- Rediseñar las secciones Projects, About Me, Career Journey, Certifications o Footer más allá de los ajustes de compatibilidad indicados.
- Implementar scrollspy, resaltado de sección activa, scroll suave o animaciones nuevas.
- Cambiar fuentes, tokens de tema o agregar meta description, Open Graph u otra mejora SEO distinta de `lang` y `<title>`.
- Cambiar el comportamiento del formulario de contacto del Footer.
- Eliminar o actualizar dependencias de `motion` u otras librerías.
- Limpiar `data-tsd-source` u otro código fuera de los archivos listados en el plan.
- Incorporar un framework de tests o pruebas end-to-end.

## Modelo de datos

Esta spec no introduce persistencia. Agrega datos estáticos centralizados para contacto y descarga de CV en `src/data/contact.ts`:

```ts
import cvFile from "../assets/file/cv_leandro_lucas_garcia_kristeff_secoff.pdf";

export interface SocialLink {
  id: "github" | "linkedin" | "email";
  name: string;
  href: string;
  external: boolean;
}

export const socialLinks: SocialLink[] = [
  {
    id: "github",
    name: "GitHub",
    href: "https://github.com/leandrogarciaks",
    external: true,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/leandrogarciaks/",
    external: true,
  },
  {
    id: "email",
    name: "Email",
    href: "mailto:garcia.leandrolucas@gmail.com",
    external: false,
  },
];

export const cvDownload = {
  href: cvFile,
  downloadName: "CV-Leandro-Garcia.pdf",
} as const;
```

`navigationLink` conserva su forma actual. Solo cambia `navigationLinks[1].name` a `"Sobre mí"`.

Contratos de botones:

- `ButtonPrimary`: recibe `textBoton`, `href` obligatorio y `classAddicional` opcional; renderiza siempre un `<a>`.
- `ButtonSecondary`: recibe `textBoton`, `href` opcional, `download` opcional, `external` opcional, `theme` (`"dark"` o `"light"`) y `classAddicional` opcional. Con `href` renderiza un `<a>`; sin `href` renderiza un `<span aria-disabled="true">` no enfocable.

## Plan de implementación

1. **Corregir las fuentes.** En `src/index.css`, actualizar los dos `@font-face` a `./assets/fonts/jetbrains-mono/JetBrainsMono.ttf` y `./assets/fonts/work-sans/WorkSans.ttf`. Prueba manual: en `npm run dev`, verificar que ambas fuentes cargan sin 404.
2. **Eliminar el fondo animado y elementos sobrantes del Hero.** Borrar `src/components/FieldCanvas.tsx`; quitar su import, `heroBackgroundConfig` y el bloque de fondo en `HeroSections.tsx`; eliminar `.hero-background` de `src/index.css`. En el Hero, quitar el botón “Un poco de lo que hago” y el `<hr />`, dejando un único contenedor con borde superior en la barra inferior.
3. **Limpiar código y estilos muertos.** Borrar `src/components/navbar/Navbar.css`; quitar el import y render comentados de `SkillsSections` en `src/App.tsx`; eliminar `.menu-toggle` de `src/index.css` si no tiene referencias; quitar los atributos `data-tsd-source` de `HeroSections.tsx`, `SocialLinks.tsx`, `ButtonPrimary.tsx`, `ButtonSecondary.tsx` y `MobileMenu.tsx`.
4. **Conectar las anclas.** Agregar `id="inicio"` con `scroll-mt-20` al Hero, `id="proyectos"` con `scroll-mt-20` a `ProjectsSection`, `id="sobre-mi"` con `scroll-mt-20` a `AboutMeSections`, `id="experiencia"` con `scroll-mt-20` a `CareerJourneySection` e `id="contacto"` con `scroll-mt-20` al contenedor raíz de `Footer`. Cambiar el label en `src/data/navigation.ts` a “Sobre mí”.
5. **Centralizar contacto y actualizar redes.** Crear `src/data/contact.ts` con `socialLinks` y `cvDownload`. En `SocialLinks.tsx`, renderizar los enlaces desde `socialLinks`, agregar `aria-label` descriptivo por red, `aria-hidden="true"` en los SVG, `target="_blank"` y `rel="noopener noreferrer"` solo para enlaces externos, foco visible con `--color-focus` y área táctil ampliada (`p-2 -m-2`).
6. **Refactorizar los botones.** Crear la base visual compartida en `src/components/ui/buttonStyles.ts` y reescribir `ButtonPrimary.tsx` y `ButtonSecondary.tsx` con los contratos definidos. Ambos deben compartir altura mínima de 48px, padding horizontal de 24px, `rounded-xl`, tipografía de 16px, `gap-2`, ancho completo en móvil y automático desde `sm`, sin márgenes externos ni `max-w`. `ButtonPrimary` usa `bg-lime text-charcoal` y borde de foco con `focus`; `ButtonSecondary` usa variantes `dark` y `light` con bordes y textos de los tokens del tema. Actualizar `HeroSections` (`Ver proyectos` con `href="#proyectos"` y `Descargar CV` con `cvDownload`), `CareerJourneySection` (`Descargar CV`) y `CertificationsItem` (URL externa si `certificateUrl` existe; texto deshabilitado si es `null`).
7. **Rehacer el Header.** En `Navbar.tsx` y `DesktopMenu.tsx`, usar un contenedor `mx-auto flex h-20 w-full max-w-[90rem] items-center justify-between px-5` compartido con el Hero. Reemplazar el `<h3>` por un `<a href="#inicio">` con `Leandro` en `text-dark-text` y `.dev` en `text-lime`. En desktop, enlaces con `text-muted-dark hover:text-dark-text`, transición de color y foco visible con el token `focus`. No agregar CTA nuevo.
8. **Accesibilidad y comportamiento del menú móvil.** En `MobileMenu.tsx`, agregar al botón hamburguesa `type="button"`, `aria-label="Abrir menú"`, `aria-expanded` y `aria-controls="mobile-navigation"`. El overlay debe ser un diálogo con `id="mobile-navigation"`, `role="dialog"`, `aria-modal="true"` y `aria-label="Menú de navegación"`. Sacar el botón de cierre fuera del `<ul>` (HTML válido), manteniéndolo centrado arriba de los enlaces, darle `aria-label="Cerrar menú"` y enfocarlo al abrir. No implementar trampa de foco manual. Implementar cierre con Escape con retorno de foco al botón hamburguesa, bloqueo del scroll de `html` y `body` mientras el menú está abierto (sin que el overlay genere scroll propio: `overflow-hidden`) y su restauración al cerrar desde los handlers (sin `useEffect`), cierre al elegir un enlace y eliminación del `console.log`. Reemplazar las clases CSS del menú móvil por utilidades Tailwind con `bg-charcoal` y `text-dark-text`; quitar de `src/index.css` `.mobile-menu`, `.mobile-overlay`, `.mobile-links` y el `@media (max-width: 768px)` asociado.
9. **Rehacer el layout del Hero.** En `HeroSections.tsx`, dejar un único `min-h-[calc(100dvh-5rem)]` en el contenedor interno y usar el mismo `mx-auto w-full max-w-[90rem] px-5` del Header. Usar grid mobile first de una columna y `lg:grid-cols-2`. En la columna izquierda: badge de disponibilidad, saludo `<p>` “Hola, soy Leandro.” y `<h1>` en dos líneas con `Frontend` en lima, `Developer` en `text-dark-text` y `_` en lima, con escala `text-4xl sm:text-6xl lg:text-7xl`. El nombre accesible del `h1` debe ser “Frontend Developer_”. En la columna derecha: el párrafo actual sin cambios de contenido y los botones “Ver proyectos” y “Descargar CV”. En la barra inferior: un único separador, texto `Buenos Aires, Argentina · UTC-3` con ícono decorativo, redes a la derecha y distribución apilada en móvil / en fila desde `sm`.
10. **Actualizar `index.html`.** Cambiar `<html lang="en">` a `<html lang="es">` y el `<title>` a `Leandro.dev | Desarrollador Frontend`.

## Criterios de aceptación

- [ ] `npm run build` finaliza sin errores de TypeScript ni de Vite.
- [ ] `npm run lint` finaliza sin errores.
- [ ] `JetBrains Mono` y `Work Sans` cargan correctamente y no hay respuestas 404 para los archivos `.ttf`.
- [ ] En 320px, 375px, 768px, 1024px y 1440px no hay scroll horizontal (`scrollWidth <= innerWidth`).
- [ ] Existen los `id` `inicio`, `sobre-mi`, `proyectos`, `experiencia` y `contacto`, y todos tienen `scroll-mt-20`.
- [ ] Los cinco enlaces del menú apuntan a anclas existentes; “Sobre mí” está escrito con tilde y “Contacto” lleva al footer.
- [ ] Al activar un enlace del menú, la sección destino queda visible debajo del Header sticky.
- [ ] El logo muestra `Leandro.dev`, tiene `.dev` en lima, es un enlace a `#inicio` y no se renderiza dentro de un `h1`, `h2` o `h3`.
- [ ] El Header y el Hero comparten el mismo ancho máximo y el mismo desplazamiento horizontal en desktop.
- [ ] No existe CTA “Hablemos” ni ningún ítem de navegación nuevo.
- [ ] `Ver proyectos` es un `<a href="#proyectos">`, recibe foco con teclado y desplaza a la sección de proyectos.
- [ ] `Descargar CV` descarga `CV-Leandro-Garcia.pdf` desde Hero y Career Journey.
- [ ] El Hero no contiene `<canvas>`, `FieldCanvas`, el botón “Un poco de lo que hago” ni un `<hr />` de separación duplicado.
- [ ] El saludo “Hola, soy Leandro.” está fuera del `h1`; el `h1` contiene `Frontend` y `Developer_` en dos líneas y su nombre accesible es “Frontend Developer_”.
- [ ] Desde 1024px el Hero muestra dos columnas; por debajo de 1024px muestra una sola columna con el párrafo y los botones después del titular.
- [ ] La barra inferior muestra `Buenos Aires, Argentina · UTC-3`, tiene un único separador y las redes quedan a la derecha en desktop y reacomodadas sin superposición en móvil.
- [ ] Los enlaces sociales tienen los `href` reales, nombres accesibles, SVG `aria-hidden`, foco visible y área táctil ampliada; GitHub y LinkedIn abren en pestaña nueva con `rel="noopener noreferrer"` y el email usa `mailto:`.
- [ ] En móvil, el botón hamburguesa tiene `aria-label`, `aria-expanded` y `aria-controls`, y el overlay usa tokens `charcoal` y `dark-text`.
- [ ] El botón de cierre del menú móvil está fuera del `<ul>`, centrado arriba de los enlaces y tiene `aria-label="Cerrar menú"`.
- [ ] Al abrir el menú móvil, el foco pasa al botón de cierre; Escape cierra el menú y devuelve el foco al botón hamburguesa. No se requiere trampa de foco.
- [ ] Mientras el menú móvil está abierto, el scroll de `html` y `body` está bloqueado, el overlay no genera scroll propio, y ambos se restauran al cerrar (sin `useEffect`).
- [ ] Al elegir un enlace del menú móvil, el menú se cierra, se navega al ancla y no se registra `console.log`.
- [ ] `ButtonPrimary` y `ButtonSecondary` comparten altura mínima, padding, radio y tipografía; ambos muestran foco visible con el token `focus` y no aplican márgenes externos.
- [ ] `ButtonSecondary` se ve legible en las variantes `dark` y `light`.
- [ ] En `CertificationsItem`, con `certificateUrl: null`, “Ver certificado” no es un enlace, tiene `aria-disabled="true"` y no descarga ningún archivo.
- [ ] `index.html` tiene `lang="es"` y el título `Leandro.dev | Desarrollador Frontend`.
- [ ] `FieldCanvas.tsx` y `Navbar.css` no existen; `.hero-background` ya no está en `src/index.css`; no quedan `data-tsd-source` en los cinco archivos del alcance ni el import comentado de `SkillsSections` en `src/App.tsx`.

## Decisiones

- **Sí:** eliminar `FieldCanvas` y el fondo animado. Es una decisión confirmada y elimina el problema de posicionamiento y altura duplicada.
- **No:** conservar la animación con ajustes de layout.
- **Sí:** logo como enlace a `#inicio`, con `Leandro` en `dark-text` y `.dev` en lima. Se confirma el comportamiento de inicio y los colores de la referencia.
- **No:** agregar CTA “Hablemos” o un enlace “Certificados”. Se prioriza mantener los textos y la navegación actuales.
- **Sí:** “Contacto” apunta directamente al footer. Es el destino actual definido para esa entrada.
- **Sí:** `scroll-mt-20` y header de altura fija `h-20` (80px). Alinea el offset de anclas con la altura real del header sticky; se descarta calcular el offset dinámicamente.
- **Sí:** ancho máximo compartido de 1440px (`max-w-[90rem]`) con `px-5` para Header y Hero. Unifica el margen izquierdo en desktop y simplifica el responsive.
- **Sí:** el titular del Hero se muestra en dos líneas, `Frontend` y `Developer_`, sin carácter `/` literal. Se sigue la composición de la captura de referencia.
- **Sí:** menú móvil con accesibilidad básica y bloqueo total del scroll (`html` y `body`), sin trampa de foco manual. El botón de cierre se mantiene centrado arriba de los enlaces, fuera del `<ul>` para que el HTML sea válido. Se descarta la trampa de foco manual porque agrega complejidad innecesaria para un menú de cinco enlaces.
- **Sí:** botones compartidos con geometría y foco comunes y variantes de color `dark` / `light`. Se descarta aplicar el estilo oscuro globalmente porque los botones también se usan sobre fondos claros.
- **Sí:** `ButtonSecondary` recibe destino y descarga por props; ya no importa el CV. Se descarta conservar el CV como comportamiento por defecto porque perpetúa el acoplamiento.
- **Sí:** en certificados sin URL, “Ver certificado” se muestra deshabilitado y sin enlace. Se descarta mantener la descarga del CV y se descarta ocultar el texto.
- **Sí:** centralizar redes y CV en `src/data/contact.ts`. Evita duplicar URLs y nombres de descarga entre componentes.
- **Sí:** conservar el párrafo y los textos actuales del Hero. Solo se corrige la separación del saludo y se agrega el separador `·` en la ubicación.

## Riesgos

| Riesgo                                                                                            | Mitigación                                                                                                                                                                                                                  |
| ------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ButtonSecondary` se usa en fondos oscuros y claros y podría perder contraste                     | Usar variantes `dark` / `light` con tokens y revisar Hero, Career Journey y Certifications antes de cerrar el paso.                                                                                                         |
| El offset `scroll-mt-20` quedaría desalineado si cambia la altura del Header                      | Fijar el Header en `h-20` y dejar la relación documentada para futuros cambios.                                                                                                                                             |
| El menú móvil con bloqueo de scroll ampliado puede dejar estilos residuales                       | Restaurar `document.documentElement.style.overflow` y `document.body.style.overflow` en los handlers de cierre, Escape y clic en enlace; verificar apertura, cierre y Escape. El menú no se desmonta durante la navegación. |
| Cambiar `CertificationsItem` a estado deshabilitado modifica una sección fuera del área principal | Mantener el cambio limitado a la llamada de `ButtonSecondary` y conservar el texto “Ver certificado”.                                                                                                                       |
| Las fuentes pueden compilar pero fallar en runtime por una ruta incorrecta                        | Verificar en `npm run dev` que no haya 404 y que `document.fonts.check` devuelva `true` para ambas familias.                                                                                                                |

## Qué NO está en esta especificación

- CTA “Hablemos” ni textos nuevos en Header o Hero.
- Enlace “Certificados” en la navegación.
- Rediseño de Projects, About Me, Career Journey, Certifications o Footer más allá de los ajustes de compatibilidad indicados.
- Scrollspy, sección activa, scroll suave o animaciones nuevas.
- Cambios de fuentes, tokens, dependencias o estrategia de SEO más allá de `lang="es"` y `<title>`.
- Cambios en el formulario de contacto.
- Limpieza de `data-tsd-source` u otros archivos fuera del área auditada.
- Tests automatizados o incorporación de un runner de pruebas.

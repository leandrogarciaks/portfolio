# SPEC 07 — Formulario de contacto seguro con hCaptcha

> **Estado:** Aprobado
> **Depende de:** SPEC 05
> **Fecha:** 2026-12-26
> **Objetivo:** Endurecer el formulario de contacto con hCaptcha, validación y saneamiento en cliente, payload por allowlist y honeypot, sin backend propio ni adjuntos.

## Por qué existe esta especificación

La auditoría `specs/audits/07-formulario-contacto-seguro-audit.md` encontró que el formulario envía la `access_key` pública de Web3Forms sin captcha ni validación más allá de `required` y `type="email"`. Eso permite automatizar envíos, agotar la cuota gratuita mensual y colar HTML, esquemas peligrosos o textos de longitud arbitraria.

Esta spec implementa las mitigaciones gratuitas y de cliente: hCaptcha de Web3Forms, validación y saneamiento puros, payload explícito, honeypot y limpieza de hallazgos menores. Se mantiene Web3Forms como transporte y se acepta que la `access_key` siga siendo pública. La protección definitiva del lado servidor queda fuera de esta iteración.

## Alcance

**Dentro:**

- Agregar `@hcaptcha/react-hcaptcha` como dependencia y verificar que compile con React 19 y React Compiler (`npm run build`).
- Agregar `VITE_HCAPTCHA_SITE_KEY=` (vacía) a `.env.example`, completar `.env.example` con `VITE_WEB3FORMS_ACCESS_URL=https://api.web3forms.com/submit` y no escribir valores de claves, sitekeys ni tokens en `.env.example`, la spec ni la documentación. La sitekey gratuita de Web3Forms se obtiene desde la documentación oficial de Web3Forms o desde el panel del propietario y se configura solo en el `.env` local y en las variables de entorno de Vercel.
- Crear `src/lib/contactValidation.ts` con límites, tipos, mensajes de error y `validateContactForm`, sin dependencias de React ni del DOM.
- Hacer `trim` de los tres campos en la validación y limitar longitudes: `name` 80, `email` 254, `message` 2000 caracteres.
- Validar formato de email con una regla propia: texto sin espacios, un único `@`, dominio con al menos un punto y TLD de 2 o más caracteres.
- Rechazar caracteres de control (en `message` se permite `\n`), los caracteres `<` y `>` y los esquemas `javascript:`, `data:` y `vbscript:` sin distinguir mayúsculas ni espacios antes de los dos puntos.
- Validar el formulario con `noValidate` y errores inline en español por campo, usando `aria-invalid`, `aria-describedby` y `role="alert"`; enfocar el primer campo inválido al enviar.
- Convertir los campos en controlados, revalidar al editar después del primer intento de envío y deshabilitar el submit mientras haya errores, falte token de hCaptcha o haya un envío en curso.
- Agregar `maxLength` a los tres campos: 80, 254 y 2000.
- Agregar un honeypot oculto llamado `website`, no enfocable y fuera del árbol de accesibilidad; si llega con valor, no se llama al API y se muestra el toast de error genérico con el enlace `mailto:`.
- Construir el payload con una allowlist explícita usando `new FormData()` y `append`: `name`, `email`, `message` (valores ya recortados), `access_key` y `h-captcha-response`. No incluir `website` ni archivos.
- No agregar `input type="file"` ni `enctype="multipart/form-data"`; mantener el formulario sin adjuntos.
- Integrar `<HCaptcha>` de `@hcaptcha/react-hcaptcha` con la sitekey de `VITE_HCAPTCHA_SITE_KEY`, `reCaptchaCompat={false}` y `theme="dark"`; guardar el token en estado, limpiarlo en `onExpire` y `onError` y resetear el widget con `resetCaptcha()` después de cada envío, con éxito o con error.
- Validar antes del envío que existan `VITE_WEB3FORMS_ACCESS_KEY`, `VITE_WEB3FORMS_ACCESS_URL` y `VITE_HCAPTCHA_SITE_KEY`. Si faltan, no llamar a `fetch`, mostrar el toast de error genérico con el `mailto:` y emitir un `console.warn` solo con el nombre de la variable faltante y solo cuando `import.meta.env.DEV` sea verdadero.
- Si falta `VITE_HCAPTCHA_SITE_KEY`, no renderizar el widget, mostrar en su lugar un texto de error de verificación y mantener el submit deshabilitado.
- Eliminar `console.log({ data })` y no registrar payloads, respuestas ni datos personales.
- Reemplazar el texto «Se abrirá tu aplicación de correo.» por «Tu mensaje se envía desde este formulario.».
- Agregar el token de color de error que use el formulario (por ejemplo `--color-error`) en `src/index.css` y aplicarlo solo a los mensajes de error inline.
- Actualizar `README.md` y `AGENTS.md` con las variables de entorno sin copiar sus valores, `src/lib/contactValidation.ts`, el paso manual de activar hCaptcha en el panel de Web3Forms, la configuración de `VITE_HCAPTCHA_SITE_KEY` en Vercel y las limitaciones aceptadas.
- Verificar con `npm run lint`, `npm run build` y pruebas manuales en `npm run dev` y `npm run preview`.

**Fuera de alcance (para especificaciones futuras):**

- Migrar a un backend propio o a Vercel Function + Resend + Turnstile.
- Validación o rate limiting del lado servidor, ocultar la `access_key` o restringirla por dominio.
- Adjuntos de cualquier tipo en el formulario, incluso si Web3Forms pasa a plan PRO.
- Cambiar el proveedor, el plan de Web3Forms o el formato del correo que recibe el propietario.
- Agregar pruebas automatizadas, analítica o instrumentación.
- Rediseñar el formulario, cambiar sus campos, labels, placeholders o el layout del Footer.
- Cambiar los textos de éxito/error ni el enlace `mailto:` de respaldo.
- Agregar `subject`, `from_name`, autorespuesta u otros campos a Web3Forms.
- Persistir borradores o datos del formulario en localStorage.

## Modelo de datos

`src/lib/contactValidation.ts` no persiste datos y expone:

```ts
export type ContactField = "name" | "email" | "message";

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export type ContactValidationErrors = Partial<Record<ContactField, string>>;

export interface ContactValidationResult {
  valid: boolean;
  values: ContactFormValues;
  errors: ContactValidationErrors;
}

export const CONTACT_FIELD_LIMITS = {
  name: 80,
  email: 254,
  message: 2000,
} as const;

export function validateContactForm(
  values: ContactFormValues,
): ContactValidationResult;
```

- `validateContactForm` devuelve siempre `values` con los tres campos recortados y un solo mensaje de error por campo, evaluado en este orden: obligatorio, longitud, contenido no permitido, formato de email.
- Mensajes de error exactos:
  - `name`: «Ingresá tu nombre.» / «El nombre no puede superar los 80 caracteres.»
  - `email`: «Ingresá tu email.» / «El email no puede superar los 254 caracteres.» / «Ingresá un email válido.»
  - `message`: «Escribí tu mensaje.» / «El mensaje no puede superar los 2000 caracteres.»
  - Contenido no permitido en cualquier campo: «No uses los caracteres < o >.» / «El texto contiene caracteres no permitidos.» / «No se permiten enlaces con esquemas como javascript:, data: o vbscript:.»
- `ContactForm.tsx` mantiene estado local: `values: ContactFormValues`, `errors: ContactValidationErrors`, `hasSubmitted: boolean`, `isSubmitting: boolean` y `captchaToken: string | null`, más un `useRef` del widget de hCaptcha. No hay estado global ni contexto nuevo.
- El payload se arma dentro de `ContactForm.tsx` con una función local que hace `append` solo de `name`, `email`, `message`, `access_key` y `h-captcha-response`, en ese orden.
- `.env.example` queda con tres variables y ningún valor sensible:

```dotenv
VITE_WEB3FORMS_ACCESS_KEY=
VITE_WEB3FORMS_ACCESS_URL=https://api.web3forms.com/submit
VITE_HCAPTCHA_SITE_KEY=
```

## Plan de implementación

1. **Instalar dependencia y documentar entorno.** Ejecutar `npm install @hcaptcha/react-hcaptcha`. Actualizar `.env.example` con las tres variables vacías salvo `VITE_WEB3FORMS_ACCESS_URL`. Prueba manual: `npm run build` pasa; `.env.example` declara las tres variables y no contiene valores de claves, sitekeys ni tokens.

2. **Crear `src/lib/contactValidation.ts`.** Implementar `ContactField`, `ContactFormValues`, `ContactValidationErrors`, `ContactValidationResult`, `CONTACT_FIELD_LIMITS` y `validateContactForm` según el modelo de datos, con reglas puras de `trim`, obligatoriedad, longitud, caracteres de control, `<`, `>`, esquemas peligrosos y formato de email. Prueba manual: `npm run build` y `npm run lint` pasan; el módulo todavía no se importa desde componentes.

3. **Conectar validación inline en `ContactForm.tsx`.** Convertir `name`, `email` y `message` en campos controlados con `maxLength`, agregar `noValidate` al `<form>`, renderizar debajo de cada campo su error con `id="{field}-error"`, `role="alert"` y `text-error`, y enlazarlo con `aria-invalid` y `aria-describedby`. Al enviar, ejecutar `validateContactForm`; si hay errores, actualizar `errors`, marcar `hasSubmitted`, enfocar el primer campo inválido y no llamar al API. Después del primer intento, revalidar en cada cambio de campo y deshabilitar el submit mientras exista algún error. Agregar `--color-error` en `src/index.css`. Prueba manual: con campos vacíos o un email inválido no hay petición de red, se muestran los errores, el foco va al primer campo inválido y el botón queda deshabilitado hasta corregir.

4. **Asegurar el payload, el honeypot y la configuración.** Reemplazar `new FormData(event.currentTarget)` por el payload de allowlist armado con los valores validados. Agregar el bloque oculto del honeypot `website`. Si el honeypot tiene valor, cortar el flujo sin llamar al API y mostrar el toast de error genérico. Validar las tres variables de entorno antes del envío según el alcance, eliminar `console.log({ data })`, reemplazar el texto de ayuda por «Tu mensaje se envía desde este formulario.» y evitar cualquier log de payload o respuesta. Prueba manual: en la pestaña Network el body del POST contiene solo `name`, `email`, `message`, `access_key` y `h-captcha-response` (cuando el paso 5 esté hecho), sin campos extra ni archivos; rellenar el honeypot con DevTools impide la petición; la consola no muestra datos del envío; con una variable faltante no hay petición y aparece el toast con el `mailto:`.

5. **Integrar hCaptcha.** Agregar `<HCaptcha>` dentro del formulario con `ref`, `sitekey` desde `VITE_HCAPTCHA_SITE_KEY`, `reCaptchaCompat={false}`, `theme="dark"`, `onVerify` para guardar el token, y `onExpire`/`onError` para limpiarlo. Deshabilitar el submit mientras `captchaToken` sea `null`, adjuntar `h-captcha-response` al payload, y llamar a `resetCaptcha()` y limpiar el token después de cada intento de envío, tanto en éxito como en error. Si falta la sitekey, no renderizar el widget, mostrar el mensaje de verificación no disponible y mantener el submit deshabilitado. Prueba manual: con `VITE_HCAPTCHA_SITE_KEY` configurada en el `.env` local el widget aparece en el formulario, el botón está deshabilitado hasta resolverlo, el POST incluye `h-captcha-response`, tras el éxito o un error de red el widget se resetea y el botón vuelve a quedar deshabilitado hasta resolverlo de nuevo; al expirar el token el botón se deshabilita.

6. **Actualizar documentación.** En `README.md` y `AGENTS.md`, documentar las tres variables de entorno sin copiar sus valores, agregar `src/lib/contactValidation.ts` al layout del proyecto, indicar el requisito operativo de activar hCaptcha en el panel de Web3Forms, indicar que la sitekey se obtiene de la documentación oficial de Web3Forms y que `VITE_HCAPTCHA_SITE_KEY` debe configurarse en `.env` local y en las variables de entorno de Vercel antes de desplegar, y dejar escritas las limitaciones aceptadas: `access_key` pública, validación cliente evitable con una llamada directa al API y ausencia total de adjuntos. Prueba manual: `npm run lint` y `npm run build` pasan; la documentación refleja el flujo real y los pasos manuales.

## Criterios de aceptación

- [ ] `npm run lint` finaliza sin errores.
- [ ] `npm run build` finaliza sin errores de TypeScript ni de Vite con `@hcaptcha/react-hcaptcha` instalado.
- [ ] `@hcaptcha/react-hcaptcha` figura en `dependencies` de `package.json` y el lockfile está actualizado.
- [ ] `.env.example` contiene `VITE_WEB3FORMS_ACCESS_KEY=`, `VITE_WEB3FORMS_ACCESS_URL=https://api.web3forms.com/submit` y `VITE_HCAPTCHA_SITE_KEY=`, sin valores de claves, sitekeys ni tokens.
- [ ] Ni la spec, ni `.env.example`, ni `README.md`, ni `AGENTS.md` contienen el valor literal de la sitekey, de la `access_key` ni de tokens.
- [ ] `src/lib/contactValidation.ts` exporta `ContactField`, `ContactFormValues`, `ContactValidationErrors`, `ContactValidationResult`, `CONTACT_FIELD_LIMITS` y `validateContactForm`, y no importa React ni APIs del DOM.
- [ ] `validateContactForm` recorta los tres campos y acepta un formulario válido.
- [ ] Un nombre de 81 caracteres, un email de 255 o un mensaje de 2001 se rechazan con el mensaje exacto definido.
- [ ] Un email sin `@`, sin dominio o sin TLD válido se rechaza con «Ingresá un email válido.».
- [ ] Un texto con `<script>`, `<iframe>`, `<a>`, `javascript:`, `data:` o `vbscript:` se rechaza en cualquier campo.
- [ ] Un texto con caracteres de control se rechaza; en `message` el salto de línea `\n` se acepta.
- [ ] El `<form>` tiene `noValidate`, los campos tienen `maxLength` 80, 254 y 2000, y conservan `required` y sus labels.
- [ ] Cada campo inválido muestra su error debajo con `role="alert"`, `id="{field}-error"`, `aria-invalid="true"` y `aria-describedby="{field}-error"`.
- [ ] Al enviar con errores no se llama a `fetch`, el foco se mueve al primer campo inválido y el submit queda deshabilitado.
- [ ] Después del primer intento, corregir un campo revalida y hace desaparecer su error; el submit se habilita cuando no quedan errores, hay token y no hay envío en curso.
- [ ] El payload se construye con `new FormData()` y la allowlist exacta `name`, `email`, `message`, `access_key`, `h-captcha-response`; no incluye `website`, archivos ni otros campos.
- [ ] El formulario no contiene `input type="file"` ni `enctype="multipart/form-data"`.
- [ ] El honeypot `website` no es enfocable, está oculto y fuera del árbol de accesibilidad; si tiene valor no se envía la petición y se muestra el toast de error genérico con el enlace `mailto:`.
- [ ] El widget de hCaptcha se renderiza con `reCaptchaCompat={false}`, `theme="dark"` y la sitekey de `VITE_HCAPTCHA_SITE_KEY`.
- [ ] Sin token de hCaptcha el botón de envío está deshabilitado; al resolver el desafío se habilita y el token se envía como `h-captcha-response`.
- [ ] Al expirar o fallar el desafío, el token se limpia y el submit vuelve a estar deshabilitado.
- [ ] Después de un envío exitoso, de un error de red y de una respuesta con `success: false`, el widget se resetea y el token queda en `null`.
- [ ] Si falta `VITE_WEB3FORMS_ACCESS_KEY`, `VITE_WEB3FORMS_ACCESS_URL` o `VITE_HCAPTCHA_SITE_KEY`, no se llama a `fetch` y se muestra el toast de error genérico con el `mailto:`; en desarrollo se emite un `console.warn` solo con el nombre de la variable faltante.
- [ ] Si falta `VITE_HCAPTCHA_SITE_KEY`, no se renderiza el widget, se muestra el mensaje de verificación no disponible y el submit permanece deshabilitado.
- [ ] No existe `console.log({ data })` ni ningún log de payload, respuesta o datos personales del formulario.
- [ ] El texto de ayuda dice «Tu mensaje se envía desde este formulario.» y ya no menciona abrir la aplicación de correo.
- [ ] `src/index.css` define `--color-error` y solo los mensajes de error inline lo usan.
- [ ] `README.md` y `AGENTS.md` documentan las tres variables sin copiar sus valores, `src/lib/contactValidation.ts`, el paso manual en el panel de Web3Forms, la variable en Vercel y las limitaciones aceptadas.
- [ ] Con hCaptcha activado manualmente en el panel de Web3Forms y `VITE_HCAPTCHA_SITE_KEY` configurada en Vercel, un envío válido desde la página llega al correo y un POST directo al API de Web3Forms sin token válido es rechazado por el servicio.
- [ ] En local, con `VITE_HCAPTCHA_SITE_KEY` configurada en `.env`, un envío válido muestra el toast de éxito y el widget queda reseteado.

## Decisiones

- **Sí:** sitekey de hCaptcha en `VITE_HCAPTCHA_SITE_KEY`, con la variable vacía en `.env.example` y el valor fuera de la spec y la documentación. Mantiene consistencia con las variables de Web3Forms y evita versionar valores; hay que configurarla en `.env` local y en Vercel.
- **Sí:** la spec y la documentación solo enumeran nombres de variables y remiten a la documentación oficial de Web3Forms para obtener la sitekey. Ningún valor de clave, sitekey o token se copia en archivos versionados.
- **Sí:** hCaptcha gratuito de Web3Forms con `@hcaptcha/react-hcaptcha` y `reCaptchaCompat={false}`. Es la barrera anti-abuso efectiva sin cambiar de transporte ni pagar un plan.
- **Sí:** honeypot propio `website`, oculto, no enfocable y fuera del árbol de accesibilidad. Atrapa bots simples sin costo ni fricción para el usuario; no se envía en el payload.
- **Sí:** rechazar entradas con `<`, `>`, caracteres de control o esquemas peligrosos en lugar de limpiarlas en silencio. El usuario ve un error claro y el mensaje enviado es exactamente el que escribió; se acepta que un texto legítimo con `<` o `>` deba reformularse.
- **Sí:** validación propia con `noValidate`, errores inline y foco en el primer inválido. Es la única forma de dar mensajes consistentes para reglas que el navegador no valida.
- **Sí:** payload por allowlist con `new FormData()` y `append` y sin adjuntos. Garantiza que ningún campo futuro se filtre al API sin revisión.
- **Sí:** resetear el widget de hCaptcha después de cada intento de envío. Los tokens son de un solo uso; sin reset el siguiente envío fallaría o reutilizaría un token vencido.
- **Sí:** validar las tres variables de entorno antes del envío y avisar solo en desarrollo con el nombre de la variable faltante. Evita `fetch(undefined)` sin exponer valores en producción.
- **Sí:** mantener el toast de éxito/error actual y el enlace `mailto:` de respaldo; reemplazar solo el texto de ayuda engañoso.
- **No:** migrar a Vercel Function + Resend + Turnstile, ocultar la `access_key` o validar en servidor. Queda para una spec futura; en el plan free de Web3Forms la key es pública por diseño.
- **No:** agregar tests automatizados. El proyecto no tiene suite de tests; la verificación es manual más `npm run lint` y `npm run build`.
- **No:** resetear los campos del formulario tras un envío exitoso. Se conserva el comportamiento actual; el reset del captcha ya impide reenviar sin una nueva verificación.
- **No:** sanear con librerías externas como DOMPurify. El formulario es de texto plano y las reglas propias de rechazo cubren el alcance sin sumar dependencias.

## Riesgos

| Riesgo                                                                                                               | Mitigación                                                                                                                                                                 |
| -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| El script de hCaptcha no carga (bloqueador, red o error del proveedor) y el submit queda deshabilitado para siempre. | Limpiar el token en `onError`, mostrar un mensaje de verificación no disponible con el enlace `mailto:` de respaldo y documentar que el usuario puede escribir por correo. |
| hCaptcha no se activa en el panel de Web3Forms y el token del cliente no protege las llamadas directas al API.       | Documentar y ejecutar el paso manual en el panel de Web3Forms; incluir en criterios de aceptación la prueba de un POST directo sin token válido.                           |
| `VITE_HCAPTCHA_SITE_KEY` no se configura en Vercel y el formulario desplegado queda sin widget ni envío.             | Documentar el nombre de la variable y la fuente oficial para obtener su valor, mostrar un mensaje claro cuando falta y verificar el deploy después de configurarla.        |
| El token de hCaptcha expira mientras el usuario completa el formulario.                                              | `onExpire` limpia el token y deshabilita el submit hasta resolver el desafío de nuevo.                                                                                     |
| El rechazo de `<` y `>` bloquea mensajes legítimos con comparaciones o código.                                       | Es una política de texto plano aceptada; el mensaje de error explica qué caracteres quitar y el `mailto:` sigue disponible como alternativa.                               |
| `@hcaptcha/react-hcaptcha` o React Compiler generan incompatibilidades con React 19.                                 | Verificar `npm run build` en el primer paso; si falla, fijar una versión compatible o ajustar el uso del `ref` sin cambiar el alcance funcional.                           |
| El toast genérico no distingue si el error fue de configuración, red o respuesta de Web3Forms.                       | Se acepta para no filtrar detalles técnicos al usuario; en desarrollo se emite un `console.warn` con el nombre de la variable faltante.                                    |

## Qué NO está en esta especificación

- Backend propio ni Vercel Function + Resend + Turnstile.
- Validación, rate limiting o restricción de dominio del lado servidor.
- Ocultar o restringir la `access_key` de Web3Forms.
- Adjuntos de cualquier tipo, incluso con plan PRO.
- Pruebas automatizadas, analítica o instrumentación.
- Rediseño del formulario, cambios de campos, labels, placeholders o layout del Footer.
- Cambios en los textos de éxito/error o en el enlace `mailto:` de respaldo.
- Campos adicionales de Web3Forms como `subject`, `from_name` o autorespuesta.
- Persistencia de borradores en localStorage.

Cada una de esas, si llega, va en su propia especificación.

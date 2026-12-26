# Frontend audit — Endurecimiento del formulario de contacto (Web3Forms + hCaptcha)

## General summary

**Scope auditado:** formulario de contacto del footer: `src/components/footer/ContactForm.tsx`, `src/components/footer/Footer.tsx` (contenedor), `src/data/contact.ts` (datos de contacto relacionados), `.env.example`, `package.json` y `index.html`. Configuración y documentación de contexto: `README.md`, `AGENTS.md` y `.gitignore`. Comportamiento del servicio contrastado con la documentación oficial de Web3Forms (access key pública, plan free de 250 envíos/mes, adjuntos solo PRO y hCaptcha gratuito).

**Dimensiones evaluadas:** React, TypeScript, Accesibilidad, Arquitectura, Best practices y seguridad del formulario (validación/saneamiento de entradas, protección anti-bot y manejo de datos en cliente). Visual design, Performance y Responsive design no aplican a este alcance.

**Limitaciones:** revisión estática de código y documentación; no se ejecutó la aplicación ni se envió un formulario real. No hay acceso al panel de Web3Forms del propietario, por lo que no se pudo verificar si hCaptcha está activado en la configuración del formulario. No hay suite de tests en el proyecto.

**Contexto confirmado:** por ahora se mantiene Web3Forms como transporte. El objetivo de esta iteración es endurecer el formulario gratuito con hCaptcha, validación/saneamiento en cliente y ausencia total de adjuntos. La `access_key` sigue siendo pública por diseño de Web3Forms (el plan free no permite ocultarla ni restringir dominio); no se migra a un backend propio en esta iteración. Cualquier control puramente cliente puede ser esquivado llamando directo al API de Web3Forms, por lo que hCaptcha es la barrera anti-abuso efectiva y la validación cliente es defensa en profundidad.

**Conteo:** 0 críticos · 2 altos · 1 medio · 3 bajos.

**Evaluación general:** el formulario funciona y ya evita adjuntos al no tener input de archivo, pero envía la `access_key` pública desde el navegador sin ninguna protección anti-bot ni validación de contenido más allá de `required` y `type="email"`. Un atacante puede automatizar envíos a la casilla del propietario (spam/phishing), agotar la cuota gratuita de 250 envíos mensuales o colar HTML, etiquetas de script, esquemas peligrosos y textos de longitud arbitraria en el mensaje. El mayor retorno gratuito está en integrar hCaptcha y sanear/limitar las entradas antes de enviar, dejando documentado que la protección definitiva del lado servidor queda fuera de alcance.

---

## Findings

### Critical

Ninguno.

### High

#### 1. El formulario no tiene captcha ni protección anti-bot; la key pública permite envíos automatizados directos
- **Priority:** High
- **File and location:** `src/components/footer/ContactForm.tsx:10-21`, `.env.example:1`, `package.json:12-18`.
- **Problem:** `onSubmit` envía directamente `FormData` a `VITE_WEB3FORMS_ACCESS_URL` con la `access_key` inyectada en el bundle público. No hay widget de captcha, token, honeypot ni ningún control anti-automatización. Cualquiera puede leer la key desde el JS desplegado y hacer `POST` al API de Web3Forms con un script.
- **Impact:** spam y phishing dirigidos a la casilla del propietario; consumo fraudulento de la cuota gratuita de 250 envíos mensuales hasta bloquear mensajes legítimos; el firewall/spam check de Web3Forms mitiga parte del volumen, pero no impide que un bot siga intentando envíos. Es el riesgo más directo sobre el formulario.
- **Recommendation:** integrar hCaptcha gratuito de Web3Forms. En React, usar `@hcaptcha/react-hcaptcha` con la sitekey gratuita `50b2fe65-b00b-4b9e-ad62-3ba471098be2` y `reCaptchaCompat={false}`, guardar el token en estado y enviarlo en el campo `h-captcha-response`; deshabilitar el submit hasta tener token y resetear el widget tras éxito o error. En el panel de Web3Forms, activar hCaptcha como opción de bloqueo de spam (paso manual fuera del código). Opcionalmente sumar un honeypot oculto para bots simples. Documentar que un atacante con la key puede seguir llamando al API por fuera de la página, por lo que esto reduce el abuso pero no lo elimina del todo.

#### 2. No hay validación ni saneamiento de las entradas: HTML, scripts, esquemas peligrosos y textos arbitrarios pasan sin control
- **Priority:** High
- **File and location:** `src/components/footer/ContactForm.tsx:64-103`, `src/components/footer/ContactForm.tsx:10-13`.
- **Problem:** los campos solo tienen `required` y el email `type="email"`. No hay límites de longitud (`maxLength`), validación de formato más estricta, rechazo de caracteres de control, ni filtro de etiquetas HTML (`<script>`, `<iframe>`, `<object>`, `<embed>`, etc.) o esquemas peligrosos (`javascript:`, `data:`, `vbscript:`). El mensaje se envía tal cual a Web3Forms y llega a la casilla del propietario.
- **Impact:** un visitante o bot puede enviar HTML/etiquetas de script, links de phishing o un mensaje de tamaño arbitrario que llega al correo con apariencia engañosa o que es incómodo de revisar. Aunque el cliente de correo (Gmail) neutraliza scripts y Web3Forms filtra spam, el contenido malicioso sigue siendo visible y clickeable, y no hay defensa en la UI que frene a un usuario normal antes del envío.
- **Recommendation:** crear un módulo de validación/saneamiento en `src/lib/` con funciones puras y límites explícitos: `trim` de todos los campos, nombre máximo ~80 caracteres, email máximo ~254 con validación de formato, mensaje máximo ~2000; rechazar caracteres de control y cualquier etiqueta HTML o esquema peligroso (`javascript:`, `data:`, `vbscript:`), mostrar errores claros por campo y no llamar al API si hay errores. No confiar solo en la validación nativa del navegador; la validación cliente sigue siendo evitable con una llamada directa al API, pero reduce el contenido malicioso enviado desde la página y mejora la UX.

### Medium

#### 3. `new FormData(event.currentTarget)` serializa todos los campos del DOM sin allowlist, incluyendo un eventual archivo o campo futuro
- **Priority:** Medium
- **File and location:** `src/components/footer/ContactForm.tsx:12-13`, `src/components/footer/ContactForm.tsx:58-119`.
- **Problem:** el payload se arma con todo el contenido del formulario y recién después se agrega la `access_key`. Hoy no existe `input type="file"` ni campos ocultos extra, por lo que no hay adjuntos; pero cualquier campo que se agregue en el futuro (incluido un archivo o un campo interno) se enviaría automáticamente a Web3Forms sin revisión.
- **Impact:** riesgo de regresión en el requisito de «sin adjuntos» y de fuga de campos que no deberían salir del navegador. También dificulta auditar exactamente qué datos se envían.
- **Recommendation:** construir el payload con una allowlist explícita de campos (`name`, `email`, `message`, `access_key`, `h-captcha-response` y, si se usa, el honeypot) usando `new FormData()` y `append`; no agregar `input type="file"`, no usar `enctype="multipart/form-data"` y no enviar campos ocultos arbitrarios. Mantener el formulario sin adjuntos como regla; si algún día se pasa a Web3Forms PRO, no habilitar adjuntos en este formulario.

### Low

#### 4. `console.log({ data })` expone la respuesta completa de Web3Forms (incluidos datos del mensaje) en la consola del navegador
- **Priority:** Low
- **File and location:** `src/components/footer/ContactForm.tsx:25-27`.
- **Problem:** después de leer `response.json()`, el handler imprime `{ data }` en consola. La respuesta de Web3Forms incluye los datos enviados por el usuario (nombre, email, mensaje) y el mensaje del servidor.
- **Impact:** datos del remitente quedan visibles en la consola del navegador y pueden ser capturados por extensiones, herramientas de diagnóstico o compartidos accidentalmente en capturas. El envío es del propio usuario que escribe, por lo que el impacto es acotado, pero no hay razón para loguearlo en producción.
- **Recommendation:** eliminar el `console.log` y no registrar payloads ni respuestas con datos personales. Si se necesita depuración, limitarla a desarrollo y a códigos/mensajes no sensibles.

#### 5. El texto de ayuda indica que se abrirá la aplicación de correo, pero el envío es por API
- **Priority:** Low
- **File and location:** `src/components/footer/ContactForm.tsx:105-108`.
- **Problem:** el párrafo «Se abrirá tu aplicación de correo.» describe un comportamiento que no existe: el formulario hace `fetch` a Web3Forms y muestra un toast; no abre `mailto:` ni el cliente de correo.
- **Impact:** expectativa incorrecta para el usuario, que puede creer que el mensaje no se envió o que debe usar su cliente de correo. No es un problema de seguridad, pero afecta la confianza y la comprensión del flujo.
- **Recommendation:** reemplazar el texto por una descripción fiel del envío (por ejemplo, que el mensaje se envía desde el formulario) o eliminarlo. Mantener el enlace `mailto:` existente como alternativa en el mensaje de error.

#### 6. `.env.example` está incompleto: falta `VITE_WEB3FORMS_ACCESS_URL`
- **Priority:** Low
- **File and location:** `.env.example:1`, `src/components/footer/ContactForm.tsx:13,18`.
- **Problem:** el código lee dos variables (`VITE_WEB3FORMS_ACCESS_KEY` y `VITE_WEB3FORMS_ACCESS_URL`), pero `.env.example` solo declara la key. Un entorno nuevo que copie el ejemplo queda con `VITE_WEB3FORMS_ACCESS_URL` indefinida y `fetch(undefined)` falla en tiempo de ejecución sin un mensaje de configuración claro.
- **Impact:** fallos de envío difíciles de diagnosticar en setups nuevos o despliegues, y documentación de entorno engañosa. No afecta al sitio ya configurado.
- **Recommendation:** agregar `VITE_WEB3FORMS_ACCESS_URL=https://api.web3forms.com/submit` al `.env.example` (sin valores reales de la key) y, si se quiere, validar en el cliente que ambas variables existan antes de intentar el envío mostrando un mensaje genérico.

---

## Correctly implemented aspects

- El formulario ya está libre de adjuntos: no hay `input type="file"`, no hay campos ocultos de archivo y el `FormData` actual solo contiene `name`, `email`, `message` y la `access_key` agregada por código. Además, el plan free de Web3Forms no admite adjuntos (son función PRO), por lo que no se puede enviar software malicioso como archivo desde esta implementación.
- Los tres campos tienen `<label htmlFor>` asociados a `id` (`ContactForm.tsx:61-103`), con `required` y `type="email"` en el email, lo que da una base de accesibilidad y validación nativa.
- El manejo de envío comprueba `response.ok` y `data.success`, captura errores de red y muestra feedback al usuario con un enlace `mailto:` de respaldo (`ContactForm.tsx:23-50`).
- El botón de envío se deshabilita mientras `isSubmitting` está activo y comunica el estado «Enviando...» (`ContactForm.tsx:110-117`), evitando dobles envíos mientras hay una petición en curso.
- Se mantienen clases `focus-visible` y estilos de foco en campos y botón, coherentes con el resto del proyecto.
- `.gitignore` excluye `.env` y `.env.*` salvo `.env.example`, evitando versionar credenciales locales.
- La `access_key` de Web3Forms es pública por diseño y no almacena datos sensibles; el riesgo real de abuso está cubierto por el hallazgo 1, no por intentar ocultarla en el cliente.
- El footer está aislado en `Footer.tsx` y el formulario en su propio componente, por lo que la validación y el captcha pueden incorporarse sin tocar la estructura de la página.

## Conclusion and suggested next steps

- Crear la spec correspondiente a partir de esta auditoría para implementar, en una iteración acotada: hCaptcha gratuito de Web3Forms en `ContactForm.tsx` (token `h-captcha-response`, botón deshabilitado hasta resolver, reset tras éxito/error); módulo `src/lib/contactValidation.ts` con validación/saneamiento puro; payload explícito por allowlist; eliminación del `console.log`; actualización del texto misleading; y completar `.env.example` con la URL del API.
- Incluir como requisito operativo externo activar hCaptcha en la configuración del formulario dentro del panel de Web3Forms. Sin ese paso, el widget del cliente no protege el API.
- Agregar `@hcaptcha/react-hcaptcha` como dependencia y verificar compatibilidad con React 19 al implementar. No hay suite de tests en el proyecto; la verificación será manual más `npm run lint` y `npm run build`.
- Documentar en la spec las limitaciones aceptadas: la `access_key` sigue siendo pública, la validación cliente puede esquivarse con una llamada directa y la protección definitiva (validación en servidor, ocultamiento de credenciales, bloqueo de adjuntos a nivel API) queda para una posible migración futura a Vercel Function + Resend + Turnstile.
- Esta auditoría no modifica archivos de aplicación; la implementación queda pendiente de revisión y aprobación de la spec correspondiente (`specs/07-...md`).

# Template para una especificación útil

Este archivo es la referencia que consulta la skill `/spec` al generar especificaciones. Cada sección incluye su propósito y un ejemplo mínimo. **No es texto para copiar literalmente** — es la forma que la skill debe respetar.

---

## Encabezado

Cada especificación comienza con metadatos en un bloque de cita (sin tablas, sin bloques, tal como se muestra a continuación):

```markdown
# SPEC NN — Título corto y descriptivo

> **Estado:** Borrador
> **Depende de:** SPEC 01, SPEC 02
> **Fecha:** YYYY-MM-DD
> **Objetivo:** Una oración. Si necesitás dos oraciones, la funcionalidad es demasiado grande.
```

**Estados válidos:** `Borrador`, `En revisión`, `Aprobado`, `Implementado`, `Obsoleto`.

> Las etiquetas de arriba son los valores por defecto en inglés. La skill también acepta equivalentes en cualquier idioma (por ejemplo, español `Borrador` / `En revisión` / `Aprobado` / `Implementado` / `Obsoleto`). Elegí un conjunto por repositorio y mantené la consistencia.

**Regla del objetivo:** una oración que una persona lea en 5 segundos y entienda qué se va a construir. Si no cabe en una oración, dividí la funcionalidad.

Idioma: las especificaciones de este repositorio se escriben en español. Los identificadores técnicos, nombres de archivo, componentes y endpoints se conservan en su idioma original (generalmente inglés).

---

## Sección 1 — Por qué existe esta especificación (opcional)

Para especificaciones que toman decisiones no obvias o rompen patrones del proyecto, una sección breve que explique el **por qué** del trabajo. No el qué — el qué viene después.

Para especificaciones simples, omitila.

---

## Sección 2 — Alcance

Dos sub-bloques explícitos. **Ambos son obligatorios.**

```markdown
## Alcance

**Dentro:**

- Cosa concreta uno.
- Cosa concreta dos.

**Fuera de alcance (para especificaciones futuras):**

- Algo que se podría hacer pero no ahora.
- Algo que surgió en la conversación pero no está dentro.
```

**Por qué importa el "fuera":** captura las cosas que el usuario mencionó durante la fase de preguntas pero se decidieron diferir. Sin ese registro, durante la implementación habrá la tentación de incluirlas "mientras estamos en esto".

---

## Sección 3 — Modelo de datos

Las estructuras concretas que aparecen o cambian. Usá código real, no pseudocódigo abstracto.

```markdown
## Modelo de datos

\`\`\`ts
interface Certification {
  id: number;
  title: string;
  institution: string;
  year: number;
}
\`\`\`
```

Convenciones:

- Nombres de campos y claves en inglés (identificadores técnicos).

Si la funcionalidad no introduce nuevas estructuras de datos, escribalo explícitamente: _"Esta funcionalidad no introduce nuevas estructuras de datos. Reusa el modelo de la SPEC 01."_
```

---

## Sección 4 — Plan de implementación

Pasos numerados. Cada paso debe dejar el sistema en un estado **funcional y ejecutable**. Nada de "implementar a medias y continuar mañana".

```markdown
## Plan de implementación

1. Crear archivo X con un esqueleto vacío.
2. Implementar función A en X. Prueba manual: ejecutar Y, ver Z.
3. Conectar X al módulo W existente.
4. ...
```

**Reglas:**

- Cada paso debe ser commitable por sí solo.
- Si un paso requiere más de 30–50 líneas de código, dividilo.
- El último paso del plan **no es** "probar todo" — eso son los criterios de aceptación.

---

## Sección 5 — Criterios de aceptación

Lista de verificación booleana. Cada elemento se puede verificar con sí o no.

```markdown
## Criterios de aceptación

- [ ] La página carga sin errores en la consola.
- [ ] Al enviar el formulario se crea exactamente un registro.
- [ ] Al recargar la página se conserva el filtro seleccionado.
```

**Antipatrones a evitar:**

- ❌ "Que funcione bien." → no verificable.
- ❌ "Buena UX." → subjetivo.
- ❌ "Sin errores." → no operativo.
- ✅ "Al presionar Esc se pausa la aplicación y se muestra el menú." → verificable, booleano.

---

## Sección 6 — Decisiones tomadas y descartadas

La sección que más valor tiene tres meses después. Capturá **qué consideraste**, no solo qué elegiste.

```markdown
## Decisiones

- **Sí:** localStorage para persistencia. Caben en <5MB y no necesitamos consultas.
- **No:** IndexedDB. Sobreingeniería para este caso.
- **Sí:** clave con versión (`save:v1`). Nos permite migrar el esquema después sin romper.
- **No:** sincronización en la nube. Va en otra especificación si alguna vez llega.
```

Cada decisión idealmente tiene una razón breve. Las decisiones sin razón son las primeras en ser cuestionadas después.

---

## Sección 7 — Riesgos identificados (opcional)

Solo cuando hay riesgos no obvios. Tabla simple:

```markdown
## Riesgos

| Riesgo                                  | Mitigación                                                                  |
| --------------------------------------- | --------------------------------------------------------------------------- |
| localStorage deshabilitado en modo privado | Fallback a objeto en memoria. La aplicación sigue funcionando, solo no persiste. |
| Esquema futuro incompatible             | La clave incluye `:v1`. Migración documentada.                              |
```

Para especificaciones pequeñas o funcionalidades muy contenidas, omitila.

---

## Sección final — Qué NO está en esta especificación (refuerzo)

Repetí explícitamente al final qué **no** se hará en esta especificación. Esta repetición es deliberada — la sección de Alcance ya lo dice, pero al final del documento sirve como recordatorio cuando alguien lee solo las últimas líneas.

```markdown
## Qué NO está en esta especificación

- Editor visual (otra especificación si alguna vez llega).
- Multijugador.
- Versión móvil.

Cada una de esas, si llega, va en su propia especificación.
```

---

## Reglas globales del documento completo

- **Una oración por idea.** Si una oración tiene dos comas y un punto y coma, dividila.
- **Nombres concretos.** Si decís "el módulo de niveles", decí `src/niveles.js`. Si decís "una clave", dai la cadena exacta.
- **Sin TODOs.** Un TODO en una especificación significa que la decisión no se tomó. Tomala o anótala como decisión pendiente con una razón.
- **Sin código ejecutable extenso.** La especificación describe; el código se escribe después. Snippets cortos para ilustrar estructuras de datos están bien; funciones completas no.
- **Idioma español.** Las especificaciones de este repositorio se escriben en español; los identificadores técnicos, nombres de archivo, componentes y endpoints se conservan en su idioma original.
- **Markdown estándar.** Sin extensiones raras. Debe renderizar en GitHub sin sorpresas.

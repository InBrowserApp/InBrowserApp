## Cómo extraer direcciones de correo de un texto

Pega la línea de destinatarios de un mensaje, notas de una reunión o celdas de una hoja de cálculo. La lista se actualiza mientras escribes. Se omiten nombres, corchetes angulares y signos de puntuación circundantes. Copia las direcciones o descarga un archivo de texto sin formato con una dirección por línea.

Por ejemplo, `Ana <Ana@example.org>, sam+team@events.example.com, Ana@EXAMPLE.ORG` contiene tres coincidencias. Con **Eliminar duplicados** activado, la lista contiene dos direcciones en su orden original.

- `Ana@example.org`
- `sam+team@events.example.com`

## ¿Qué direcciones se consideran duplicadas?

Los nombres de dominio no distinguen mayúsculas de minúsculas, por lo que se conserva la primera forma de `Ana@example.org`. La parte anterior a @ sí puede distinguirlas. El extractor mantiene `Ana@example.org`, `ana@example.org` y `Ana+work@example.org` por separado. No aplica reglas específicas de proveedores para puntos o etiquetas con signo más. Desactiva la eliminación de duplicados para conservar todas las apariciones.

## ¿Qué reconoce el extractor?

Busca direcciones de correo ASCII comunes con un dominio que contiene un punto, incluidos subdominios y etiquetas con signo más. Quedan fuera las partes locales entre comillas, las direcciones no ASCII y las formas ocultas como `name [at] example.com`. Revisa la lista antes de usarla, especialmente si el origen contiene código o URL.

El texto permanece en tu navegador. La herramienta no abre enlaces ni contacta servidores de correo. Encontrar una dirección no demuestra que exista el buzón. Usa el [validador de correo electrónico](/es/tools/email-validator/) para revisar la sintaxis de una dirección.

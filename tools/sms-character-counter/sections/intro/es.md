## ¿Cuántos caracteres caben en un SMS?

Pega un borrador para ver la codificación y el número estimado de segmentos. Un teléfono puede mostrar varios segmentos como un mensaje, pero tu proveedor puede cobrar cada segmento.

| Codificación     | Un SMS | Cada segmento de un SMS más largo |
| ---------------- | -----: | --------------------------------: |
| GSM-7            |    160 |                               153 |
| Unicode (UTF-16) |     70 |                                67 |

Los límites se expresan en unidades codificadas. Un mensaje largo necesita una cabecera en cada segmento para que el teléfono pueda unirlos. Por ejemplo, 161 letras inglesas simples ocupan dos segmentos y dejan 145 unidades en el segundo.

## Por qué un emoji o una comilla curva cambia el recuento

La mayoría de las letras inglesas, los dígitos y los espacios usan una unidad GSM-7. Los caracteres de extensión como `€`, `^`, `{` y `}` usan dos. Tras 159 repeticiones de `A`, `€` requiere dos segmentos.

Un carácter fuera de GSM-7 cambia todo el borrador a Unicode. Por ejemplo, sustituir el apóstrofo recto por `’` en un mensaje inglés de 80 caracteres puede convertir un segmento en dos. Cada carácter chino de `你好` usa una unidad UTF-16. El emoji 🙂 usa dos y un emoji combinado puede usar más.

Selecciona un carácter de la lista para encontrar su primera aparición. El contador muestra hasta seis ejemplos distintos. Para espacios ocultos, usa el [Comprobador de caracteres invisibles Unicode](/es/tools/unicode-invisible-character-checker/).

## Qué incluye la estimación

El contador mantiene juntos los caracteres de dos unidades y cuenta cada salto de línea del editor una vez. Usa el alfabeto GSM predeterminado y cuenta Unicode en unidades UTF-16, distribuyendo un punto de código a la vez. Los proveedores pueden tratar de otro modo los emojis combinados, sustituir puntuación, añadir texto de baja o usar otras cabeceras. Comprueba el mensaje final con tu proveedor antes de un envío masivo.

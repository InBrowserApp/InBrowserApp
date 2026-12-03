## Cómo convertir fotogramas a código de tiempo SMPTE

Selecciona la velocidad de fotogramas y el modo de numeración de tu secuencia de edición. En **Fotogramas a código de tiempo**, introduce un número de fotogramas y copia el resultado en el parte de rodaje, la hoja de sincronización de subtítulos o un marcador de la línea de tiempo. Usa **Código de tiempo a fotogramas** para localizar el fotograma de un código de tiempo. Puedes pegar los cuatro campos con sus separadores o escribir los ocho dígitos seguidos.

La calculadora empieza en el fotograma 0, al inicio del día de código de tiempo. Los resultados abarcan un ciclo de 24 horas. Si tu línea de tiempo empieza en `01:00:00:00`, convierte el código inicial y el de destino con **Código de tiempo a fotogramas**. Resta el valor inicial al del destino para saber a qué distancia está ese punto del inicio de la secuencia. A 25 fps, por ejemplo, `01:00:10:00` está 250 fotogramas después de `01:00:00:00`.

## Código de tiempo con y sin salto de numeración a 29,97 fps

El código de tiempo SMPTE identifica cada fotograma mediante horas, minutos, segundos y fotogramas. El modo sin salto (NDF) usa todos los números y separa el campo de fotogramas con dos puntos (`HH:MM:SS:FF`). A 29,97 fps, la numeración usa una base de 30 fotogramas por segundo, por lo que el código de tiempo se va quedando por detrás del tiempo real de reproducción.

El modo con salto (DF o _drop-frame_) reduce esa diferencia. A 29,97 fps, omite los números `;00` y `;01` al inicio de cada minuto salvo en los minutos 00, 10, 20, 30, 40 y 50. A 59,94 fps omite desde `;00` hasta `;03` en esos mismos puntos. Se conservan todos los fotogramas del video. El punto y coma antes del campo de fotogramas (`HH:MM:SS;FF`) identifica un resultado DF. [La guía de códigos de tiempo de Apple](https://developer.apple.com/library/archive/technotes/tn2310/_index.html) explica esta regla.

## Ejemplos de conversión

| Número de fotogramas | Velocidad y modo | Código de tiempo SMPTE |
| -------------------: | ---------------- | ---------------------- |
|                 1799 | 29,97 fps DF     | `00:00:59;29`          |
|                 1800 | 29,97 fps DF     | `00:01:00;02`          |
|                 1800 | 29,97 fps NDF    | `00:01:00:00`          |
|               17 982 | 29,97 fps DF     | `00:10:00;00`          |
|                 1500 | 25 fps           | `00:01:00:00`          |

Usa la velocidad y el modo indicados en Premiere Pro, Final Cut Pro, DaVinci Resolve o en las especificaciones de entrega. A 23,976 fps, el código de tiempo cuenta 24 números de fotograma por segundo nominal. Una marca de subtítulos como `00:01:00.500` expresa tiempo transcurrido con milisegundos. Comprueba el formato antes de pegar el valor en un editor de subtítulos.

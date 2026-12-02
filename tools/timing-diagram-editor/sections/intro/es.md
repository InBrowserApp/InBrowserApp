## Crea un diagrama de tiempos para señales digitales

Elige **Añadir señal** para crear una fila. Introduce un nombre corto y escribe la forma de onda. Cada carácter representa un intervalo de tiempo de la misma duración. Coloca las señales en filas distintas para comparar cuándo cambian en el eje común.

Usa **Cargar ejemplo** para ver juntas las señales de reloj, datos y control del intercambio. Cambia cualquier nombre o forma de onda y observa cómo se actualiza el diagrama. Usa **Deshacer** para recuperar las señales anteriores después de eliminar una fila o cargar el ejemplo.

## Lee y edita los estados de la forma de onda

- `0` indica nivel lógico bajo y `1` indica nivel lógico alto.
- `x` indica un estado desconocido. El diagrama lo muestra con un área sombreada.
- `z` indica alta impedancia. El diagrama la muestra con una línea discontinua.
- `.` prolonga el estado anterior durante un intervalo. Un punto al principio representa un estado desconocido. Puedes separar partes de la forma de onda con espacios para facilitar la lectura.

En el ejemplo, `DATA` usa `x.0.1...z.`. Empieza en estado desconocido durante dos intervalos, permanece en nivel bajo durante dos, pasa a nivel alto durante cuatro y termina en alta impedancia durante otros dos. Compara estos cambios con los de `CLK`, que alterna entre nivel bajo y alto en cada intervalo. Cambia un carácter para ver cómo se modifica el diagrama al desplazar una transición.

## Exporta el diagrama para documentar el diseño

Elige **Descargar SVG** para guardar un diagrama vectorial que puedas insertar en un documento, una presentación o una nota de diseño. Elige **Descargar WaveJSON** para guardar los nombres y las secuencias de estados en JSON para WaveDrom. Ambas exportaciones incluyen las señales con formas de onda válidas y no vacías, y usan los mismos intervalos que la vista previa.

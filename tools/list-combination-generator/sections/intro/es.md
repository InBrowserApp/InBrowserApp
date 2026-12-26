## Cómo generar todas las combinaciones

Pega cada columna en una lista distinta. Con **Añadir lista** puedes usar hasta seis. Se eliminan los espacios al principio y al final de cada línea, las líneas vacías y los duplicados de cada lista. Se distinguen mayúsculas y minúsculas.

Dos colores de camisa (`BK`, `WH`) y tres tallas (`S`, `M`, `L`) dan seis filas con un guion como separador: `BK-S`, `BK-M`, `BK-L`, `WH-S`, `WH-M`, `WH-L`. Usa un espacio para unir palabras clave o deja el separador vacío para juntar códigos.

## ¿Cuántas filas se generan?

Cada fila toma un elemento de cada lista. Multiplica las cantidades de elementos para obtener el total. Con dos tejidos más como tercera lista habría **2 × 3 × 2 = 12** variantes. La última lista cambia más rápido. Esta operación se llama producto cartesiano o combinación cruzada. Para contar selecciones de un solo conjunto, usa la [calculadora de variaciones y combinaciones](../permutation-combination-calculator/).

## Copiar texto o descargar columnas

La vista previa muestra las primeras 100 filas. Dentro de los límites de salida puedes copiar todo el texto o descargar todas las filas en CSV. Cada lista ocupa una columna con encabezado y se conservan las filas aunque el texto unido coincida. Cambia los encabezados en el [editor de CSV](../csv-editor/). Para evitar que se ejecuten fórmulas, el CSV antepone un apóstrofo a los valores que empiezan por uno de estos caracteres: `=`, `+`, `-`, `@`. Todo se procesa en el navegador.

La vista previa acorta los elementos largos con puntos suspensivos. La protección del CSV también se aplica después de un punto y coma o un tabulador (`A;=B` → `A;'=B`). Copia el texto para conservar los elementos completos sin apóstrofos añadidos.

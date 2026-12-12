## Dividir un archivo CSV por tamaño o número de filas

Elige **Tamaño de archivo** cuando un formulario de carga limite el tamaño de cada CSV. Elige **Número de filas** cuando el sistema de importación limite la cantidad de registros. Selecciona **Dividir CSV**, descarga el ZIP y extrae los archivos numerados antes de importarlos en orden.

## Cómo dividir un CSV en archivos de 5 MB o menos

Establece **Tamaño máximo por CSV** en `5` y selecciona **MB**. Cada archivo extraído puede contener hasta 5.000.000 de bytes. Para un límite de 500 KB, selecciona **KB** e introduce `500`. Un KB equivale a 1.000 bytes. El límite se aplica a cada CSV antes de la compresión, por lo que el propio ZIP puede ser mayor o menor.

Cada parte incluye el encabezado. El divisor cuenta los bytes realmente codificados, incluidas las comillas, los finales de línea, la marca de orden de bytes y la directiva de separador, si existen. Cuando el siguiente registro superaría el límite, inicia un archivo nuevo. Una nota larga puede hacer que una parte contenga menos filas que otra. Si un registro y su encabezado no caben en una parte vacía, el mensaje indica la fila de datos y los bytes que necesita. Aumenta el límite o edita esa fila antes de volver a intentarlo.

## Ejemplo con 2500 filas de datos

Fija el límite en 1000 para dividir `orders.csv` en `orders-part-1.csv`, `orders-part-2.csv` y `orders-part-3.csv`. Las partes contienen 1000, 1000 y 500 filas de datos. Cada una incluye el encabezado original para que puedas importarla por separado. Si tu sistema cuenta el encabezado como una fila más, resta uno a su límite antes de dividir.

## Encabezados, celdas con varias líneas y formatos de archivo

El primer registro se utiliza como encabezado. Las líneas en blanco y los saltos de línea dentro de campos entre comillas se interpretan según el formato CSV. Una dirección de envío o una nota de varias líneas dentro de una celda entre comillas permanece en la misma fila de datos. Los valores como `00123` se conservan tal como están escritos, aunque después una hoja de cálculo los muestre como números.

Se conservan el separador y la codificación de origen de los archivos UTF-8 y de los UTF-16 con marca de orden de bytes (BOM). Tu CSV y el ZIP se procesan en el navegador. Usa el [Editor de CSV](../csv-editor/) para revisar los encabezados de columna o editar un registro largo. Para volver a unir las partes, usa [Combinar archivos CSV](../merge-csv-files/) y mantén los archivos en orden numérico.

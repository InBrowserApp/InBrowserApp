## Cómo dividir un archivo CSV por filas

Usa esta herramienta si el sistema de importación solo admite un número determinado de filas por archivo. Elige o suelta un CSV, introduce el límite en **Filas de datos por archivo** y selecciona **Dividir CSV**. Descarga y descomprime el ZIP antes de importar en orden los archivos CSV numerados.

## Ejemplo con 2500 filas de datos

Fija el límite en 1000 para dividir `orders.csv` en `orders-part-1.csv`, `orders-part-2.csv` y `orders-part-3.csv`. Las partes contienen 1000, 1000 y 500 filas de datos. Cada una incluye el encabezado original para que puedas importarla por separado. Si tu sistema cuenta el encabezado como una fila más, resta uno a su límite antes de dividir.

## Encabezados, celdas con varias líneas y formatos de archivo

El primer registro se utiliza como encabezado. Las líneas en blanco y los saltos de línea dentro de campos entre comillas se interpretan según el formato CSV. Una dirección de envío o una nota de varias líneas dentro de una celda entre comillas permanece en la misma fila de datos. Los valores como `00123` se conservan tal como están escritos, aunque después una hoja de cálculo los muestre como números.

Se conservan el separador y la codificación de origen de los archivos UTF-8 y de los UTF-16 con marca de orden de bytes (BOM). Tu CSV y el ZIP se procesan en el navegador. Usa el [Editor de CSV](../csv-editor/) para revisar los encabezados de columna o inspeccionar el archivo antes de dividirlo, o [Combinar archivos CSV por columna](../join-csv-files/) para unir tablas a partir de una columna común.

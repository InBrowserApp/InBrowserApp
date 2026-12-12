## Cómo combinar archivos CSV con una sola fila de encabezados

Elige dos o más archivos CSV o TSV, o suéltalos juntos. La primera fila de cada archivo proporciona los nombres de las columnas. La vista previa muestra cómo se alinean los datos. Usa las flechas para cambiar el orden de los archivos y selecciona **Descargar CSV combinado**. Las filas de cada archivo mantienen su orden original, incluidos los duplicados.

## ¿Qué ocurre si las columnas están en otro orden?

Prueba los informes mensuales. Enero tiene `Order ID,Item,Units`. Febrero tiene `Item,Order ID,Region`. El archivo combinado tiene cuatro columnas en este orden: `Order ID,Item,Units,Region`. Los números de pedido de febrero aparecen bajo `Order ID`, aunque esa columna haya cambiado de posición. La región de enero y las unidades de febrero quedan vacías.

Las columnas aparecen en el orden en que se encuentran por primera vez. Se ignoran los espacios alrededor de un encabezado, pero `SKU` y `sku` son columnas distintas. Cambia los encabezados vacíos o repetidos en el [Editor de CSV](../csv-editor/) antes de combinar. Para identificar el informe de origen de cada fila, selecciona **Incluir el nombre del archivo de origen en cada fila**. Se añade una columna llamada `source_file`, con un sufijo numérico si ese nombre ya está ocupado.

## ¿Añadir filas o relacionar registros por ID?

Añade filas cuando cada archivo contenga otro lote del mismo tipo de registros, como pedidos de distintos meses. Si tienes pedidos en un archivo y datos de clientes en otro, usa [Unir archivos CSV por columna](../join-csv-files/) para relacionarlos por ID de cliente. Para dividir el archivo combinado en importaciones más pequeñas, usa el [Divisor de CSV](../csv-splitter/).

## ¿Qué formatos CSV son compatibles?

Usa UTF-8 o UTF-16 con marca de orden de bytes. La herramienta detecta separadores habituales, como comas, puntos y coma, tabulaciones y barras verticales. Si las comas decimales confunden la detección, escribe `sep=;` en una línea independiente encima del encabezado para forzar el uso del punto y coma como separador. Conserva los saltos de línea entrecomillados dentro de una celda y omite las líneas vacías. El archivo descargado es CSV separado por comas en UTF-8 con marca de orden de bytes. Los valores como `00123` conservan sus ceros en el CSV. Importa esa columna como texto para que los ceros sigan visibles en una hoja de cálculo.

La combinación se realiza en tu navegador. Se conservan los valores de las celdas, incluido el texto que una hoja de cálculo podría ejecutar como fórmula. Revisa los archivos de fuentes desconocidas antes de abrir el resultado en una hoja de cálculo.

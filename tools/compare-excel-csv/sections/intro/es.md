## Cómo comparar dos archivos de Excel o CSV por una columna clave

Abre la versión anterior como archivo original y la más reciente como archivo actualizado. Puedes comparar dos libros de Excel, dos archivos CSV o uno de cada tipo. Si el libro tiene varias hojas, elige la que quieres comparar. Coloca los nombres de las columnas en la primera fila con datos de cada hoja o archivo CSV.

Elige una columna clave en cada archivo, como el SKU, el número de pedido o el identificador del cliente. Las dos columnas clave pueden tener nombres distintos. Cada registro debe tener una clave única y no vacía dentro de su archivo. La comparación usa las claves tal como están escritas, por lo que `0012` y `12` son distintas. Ordenar las filas de cualquiera de los archivos no afecta al resultado.

## Consultar y exportar las diferencias

Un registro añadido solo aparece en el archivo actualizado. Un registro eliminado solo aparece en el original. Cuando un registro coincide por clave, el informe muestra el valor original y el actualizado de cada campo modificado. El resumen cuenta registros. Si cambian tres campos de un mismo registro, se cuenta un solo registro modificado.

Prueba el ejemplo con la lista de precios para ver una actualización de precio, un SKU descatalogado y un producto nuevo. Filtra la vista previa por tipo de cambio o descarga el informe CSV completo. Abre el informe en Excel, Hojas de cálculo de Google o LibreOffice y filtra por cambio, clave o columna.

## Qué datos se comparan

Los campos se emparejan por el encabezado de su columna. Si una columna existe en una sola versión, los valores no vacíos de esa columna también aparecen en el informe. En Excel se comparan los valores visibles, incluidos los resultados guardados de las fórmulas. Para obtener una comparación coherente, usa las mismas unidades y formatos numéricos en ambas versiones. La lectura de los archivos se hace en tu navegador.

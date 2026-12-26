## Dividir una hoja de Excel en varios archivos

Abre un libro XLSX, elige una hoja visible y selecciona la columna que identifica cada grupo. Comprueba los valores, el número de filas y los nombres antes de descargar el ZIP. Descomprime el archivo para obtener un archivo de Excel por grupo. El procesamiento se realiza en tu navegador.

Por ejemplo, una lista de pedidos tiene tres filas con las regiones Este, Oeste y Este. Elige la columna de región para obtener dos archivos. El archivo Este contiene el primer y el tercer pedido en su orden original. El archivo Oeste contiene solo el segundo. Cada archivo comienza con el mismo encabezado.

## Cómo se agrupan las filas

La primera fila no vacía es el encabezado. Las letras de columna ayudan a distinguir encabezados duplicados o ausentes. Se omiten las filas vacías. Las filas con la celda de agrupación vacía van a un archivo aparte. Se distinguen mayúsculas y minúsculas y se tienen en cuenta los espacios. Un número y los mismos dígitos guardados como texto son valores diferentes. Los archivos se numeran para evitar que nombres similares se sobrescriban.

Elige una columna con un máximo de 500 grupos. Si un identificador único de pedido crea demasiados archivos, prueba con la región o el departamento. Para pestañas de hojas existentes, usa el [divisor de libros de Excel](../excel-workbook-splitter/). Para fragmentos de tamaño fijo, usa el [divisor de CSV](../csv-splitter/).

## Qué contienen los nuevos libros

Cada archivo contiene las filas seleccionadas con sus valores guardados y formatos de número. Se omiten fórmulas, enlaces, comentarios, estilos visuales y gráficos. Si las fórmulas no tienen resultados guardados, vuelve a calcular y guardar el libro en Excel. Separa las celdas combinadas antes de dividir.

**Las filas ocultas o filtradas y las columnas ocultas se incluyen y pasan a ser visibles.** Elimina las columnas confidenciales y revisa los archivos exportados antes de compartirlos. Las hojas ocultas se omiten.

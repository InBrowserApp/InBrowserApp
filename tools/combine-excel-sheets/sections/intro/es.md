## Cómo combinar hojas de Excel

Abre un libro XLSX y elige las hojas que quieres agregar. Comprueba el número de filas y el primer registro de cada hoja seleccionada. Activa los nombres de las hojas de origen si necesitas identificar de dónde viene cada fila y descarga el libro combinado.

Las filas siguen el orden original de las hojas. Los registros duplicados se conservan. Para combinar primero archivos separados, usa [Combinar archivos Excel](../merge-excel-files/). Para dividir un libro en archivos individuales, usa [Dividir libro de Excel](../excel-workbook-splitter/).

## ¿Qué ocurre si las columnas son diferentes?

La primera fila no vacía de cada hoja proporciona los encabezados. Si enero tiene `ID, Item, Units` y febrero tiene `Item, ID, Region`, el resultado contiene `ID, Item, Units, Region`. Los ID de febrero se alinean con los de enero y los campos ausentes quedan vacíos. La columna opcional `source_sheet` identifica la hoja original. Se añade un sufijo para evitar conflictos de nombres.

Usa una tabla por hoja con encabezados de texto únicos. Se ignoran los espacios iniciales y finales, pero `SKU` y `sku` son columnas distintas. Elimina las filas de título, separa las celdas combinadas y asigna nombres a las columnas sin encabezado. Se omiten las filas vacías. Deselecciona las hojas de resumen para evitar incluir totales como registros.

## ¿Qué contiene la descarga?

El nuevo XLSX contiene valores y formatos de número. Las fórmulas se sustituyen por sus últimos resultados guardados. Si faltan resultados o están desactualizados, vuelve a calcular y guardar el archivo en Excel. Se omiten gráficos, estilos, comentarios y enlaces.

Se excluyen las hojas ocultas. **Las filas y columnas ocultas de las hojas seleccionadas pasan a ser visibles.** Revisa el resultado antes de compartirlo. El libro se procesa localmente en el navegador.

## Cómo combinar archivos Excel en un libro

Elige o arrastra al menos dos archivos XLSX. Usa las flechas para ordenar los libros, comprueba la lista de pestañas nuevas y descarga `merged.xlsx`. Cada libro aporta sus hojas visibles en su orden original. Los archivos permanecen en el navegador.

Por ejemplo, si enero y febrero tienen una hoja llamada `Sales`, el nuevo libro contiene `Sales` y `Sales (2)`. Los nombres duplicados se comparan sin distinguir mayúsculas. Los nombres largos se acortan cuando es necesario para cumplir el límite de 31 caracteres de Excel.

## ¿Qué ocurre con las fórmulas y los datos ocultos?

El libro conserva los valores de las celdas y los formatos numéricos. Las fórmulas se convierten en sus últimos resultados guardados. Un resultado puede estar desactualizado o vacío si nunca se guardó. Recalcula y guarda cada archivo de origen en Excel antes de combinar. Se eliminan gráficos, comentarios, hipervínculos y estilos visuales.

Se omiten las hojas ocultas. **Se incluyen las filas y columnas ocultas de las hojas visibles.** Los resultados guardados de fórmulas también pueden revelar datos de una hoja oculta. Revisa la descarga antes de compartirla.

## ¿Qué libros puedo combinar?

Usa archivos XLSX normales y sin cifrar. Para archivos antiguos, usa el [convertidor de XLS a XLSX](/es/tools/xls-to-xlsx-converter/). Todos los libros deben usar el mismo sistema de fechas. Mezclar los sistemas 1900 y 1904 puede desplazar las fechas 1.462 días.

Esta herramienta mantiene las hojas separadas. Para apilar filas bajo un solo encabezado, exporta las hojas como CSV y usa [unir archivos CSV](/es/tools/merge-csv-files/). Para guardar pestañas como libros separados, usa el [divisor de libros Excel](/es/tools/excel-workbook-splitter/).

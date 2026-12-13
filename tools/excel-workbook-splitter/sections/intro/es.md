## Cómo dividir hojas de Excel en archivos separados

Elige un libro `.xlsx` local. Comprueba los nombres de las hojas y sus rangos utilizados y selecciona las pestañas que necesitas. Una pestaña seleccionada se descarga como un único archivo XLSX. Varias pestañas se descargan en un ZIP con un libro separado por hoja. Por ejemplo, al seleccionar January y February se obtienen `January.xlsx` y `February.xlsx`.

Cada archivo tiene una hoja visible con el nombre de la pestaña original. La herramienta ajusta los nombres de archivo con caracteres reservados o que coincidan con otros. Tu libro original permanece en tu dispositivo y no se modifica.

## ¿Qué ocurre con las fórmulas?

Cada libro nuevo contiene los valores guardados de las celdas. Una fórmula que hace referencia a otra pestaña conserva su último resultado guardado, de modo que puedes compartir un resumen sin incluir la hoja de origen. La fórmula se elimina. El navegador no recalcula el libro. Si faltan resultados, esas celdas quedan vacías. Recalcula y guarda en Excel antes de dividir si necesitas actualizar los valores.

## Qué comprobar antes de compartir

Al principio solo se seleccionan las hojas visibles. Una hoja oculta o muy oculta pasa a ser visible si decides exportarla. **Se incluyen las filas y columnas ocultas.** Revisa los datos exportados, incluidos los resultados guardados de otras hojas, antes de enviarlos.

Se conservan texto, números, fechas, formatos numéricos comunes y celdas combinadas. Se omiten colores, fuentes, gráficos, imágenes, comentarios, enlaces y configuración del libro. Esta herramienta admite libros XLSX sin cifrar. Para un archivo antiguo, usa primero [XLS a XLSX](../xls-to-xlsx-converter/).

Para exportar un CSV por hoja, usa el [exportador de datos de hojas de cálculo](../spreadsheet-data-export/). Para dividir una tabla por número de filas o tamaño, usa el [divisor de CSV](../csv-splitter/).

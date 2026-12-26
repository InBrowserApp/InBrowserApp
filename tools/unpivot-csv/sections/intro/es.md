## Convertir una tabla ancha a formato largo

Los informes de ventas mensuales suelen tener una columna por mes. Muchos gráficos, bases de datos y herramientas de análisis necesitan una sola columna de fecha y otra de valor. **Anular la dinamización** repite los identificadores para cada medición. Conserva los registros individuales sin sumarlos.

Pega un rango de Excel o Google Sheets, o abre un archivo CSV o TSV en UTF-8. Usa una fila de encabezados con un nombre distinto para cada columna. Marca las columnas que quieras conservar, como producto y tienda. Cambia los nombres de las dos columnas nuevas si es necesario. La vista previa sigue primero el orden original de las filas y después el de las columnas.

## Ejemplo con dos meses

Para los encabezados `Producto,Ene,Feb` y una fila `Té,12,9`, conserva Producto y llama a las columnas nuevas Mes y Ventas. Las filas de salida son `Té,Ene,12` y `Té,Feb,9`. Diez productos y doce columnas de meses producen **120 filas** si se incluyen los valores vacíos.

Deja desactivada la opción **Omitir valores vacíos** para conservar las mediciones ausentes. Al activarla se eliminan las celdas vacías, pero se conserva el cero. Para identificadores con ceros iniciales, importa el CSV descargado como texto en la hoja de cálculo. La herramienta antepone un apóstrofo a las posibles fórmulas al exportar.

## ¿Cuándo debo transponer o dinamizar en su lugar?

Usa el [transpositor de CSV](../csv-transposer/) para intercambiar todos los ejes de filas y columnas. Usa el [generador de tablas dinámicas](../pivot-table-generator/) para resumir registros largos por grupo. Para un libro de Excel, copia primero el rango o [exporta la hoja a CSV](../spreadsheet-data-export/).

## Cómo eliminar filas duplicadas de un CSV

Pega un rango de una hoja de cálculo o abre un archivo UTF-8. Comprueba el separador en la vista previa, especialmente si los datos contienen comas decimales. Cambia la detección automática si las columnas no son correctas. Desactiva **La primera fila es un encabezado** si el primer registro contiene datos. Se omiten las líneas vacías, pero los saltos de línea entre comillas pertenecen a su campo.

**Fila completa** compara todos los campos. Para buscar pedidos o contactos repetidos, elige **Columnas seleccionadas** y selecciona un ID de pedido o una dirección de correo. Selecciona varias columnas para formar una clave combinada, como un ID de pedido y un código de producto. Si algún campo seleccionado está vacío, esa fila se conserva por separado para evitar unir registros no relacionados.

## ¿Qué registro debo conservar?

Supongamos que las filas son `A7,Té,2`, `B8,Café,1` y `A7,Té,5`. Las tres son distintas como filas completas. Si comparas la primera columna y conservas la última coincidencia, quedan `B8,Café,1` y después `A7,Té,5`. La vista de eliminadas contiene `A7,Té,2`. Última significa la última en la entrada, así que comprueba el orden antes de usarlo para actualizar datos.

La comparación es exacta. Importan las mayúsculas, los espacios y los ceros iniciales. Valores como `007` y `7` son distintos. Usa el [editor CSV](/es/tools/csv-editor/) para corregir entradas incoherentes antes de comparar.

## Revisar y exportar

Alterna entre filas conservadas y eliminadas para previsualizar las primeras diez de cada grupo. Al copiar o descargar se exportan todas las filas del grupo activo en el orden original, con el mismo separador y encabezado opcional. Las comillas pueden cambiar. El texto que parece una fórmula se conserva, así que importa los archivos desconocidos como texto en la hoja de cálculo.

El procesamiento se realiza en este navegador. El límite es de 256 KiB de texto UTF-8, 100 columnas y 50.000 celdas incluido el encabezado. Para limpiar varias exportaciones juntas, [combina los archivos CSV](/es/tools/merge-csv-files/) primero.

## Comprobar un CSV antes de importarlo

Pega celdas de una hoja de cálculo o abre un archivo CSV o TSV UTF-8. Confirma el separador y desactiva la opción de encabezado si la primera fila contiene datos. El perfil cubre todas las filas de datos aceptadas, hasta 256 KiB, 100 columnas y 50.000 celdas incluidos los encabezados. Se omiten las líneas vacías. Una fila con separadores pero sin valores sí cuenta.

## Valores distintos y valores que aparecen una vez

Una columna contiene `A7`, `B8`, `A7` y una celda vacía. Hay **1 de 4 (25 %) celdas vacías** y **2 valores distintos**, porque A7 cuenta una vez en ese total. Solo **1 valor aparece una vez**: B8. Despliega la columna para ver los cinco valores no vacíos más frecuentes; los empates siguen el orden de primera aparición.

Los valores se comparan como texto exacto. `01` y `1` son diferentes, al igual que las mayúsculas y minúsculas. Se conservan los espacios, por lo que una celda con solo espacios no está vacía. `NULL` y `N/A` también cuentan como texto.

## ¿Puede esta columna ser una clave?

Antes de [unir archivos CSV](/es/tools/join-csv-files/), comprueba si el número de valores distintos es igual al de filas de datos. En ese caso, cada fila tiene un valor no vacío diferente en esa columna. Los ID repetidos pueden ser válidos en un historial de pedidos. Revísalos en el [editor CSV](/es/tools/csv-editor/) antes de [eliminar duplicados](/es/tools/csv-duplicate-remover/).

Copia o descarga el resumen para compartir recuentos sin valores de ejemplo. El informe incluye los nombres de las columnas; comprueba si contienen información sensible antes de compartirlo.

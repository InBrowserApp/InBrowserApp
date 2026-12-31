## Cómo exportar Google Tasks a Excel u Hojas de cálculo de Google

En [Google Takeout](https://takeout.google.com/), desmarca todos los productos, selecciona Google Tasks y crea una exportación. Descarga el archivo y descomprímelo. Abre aquí `Tasks.json`, que encontrarás en la carpeta Tasks. Revisa la vista previa y descarga el CSV. La conversión se realiza en tu navegador sin acceder a tu cuenta de Google.

## Cómo se organizan las listas y subtareas en filas

Cada tarea ocupa una fila, en el mismo orden que en el archivo. Por ejemplo, si «Reservar una sala» es una subtarea de «Organizar un taller», ambas aparecen en la hoja de cálculo. En la fila de la subtarea, la columna `Parent task` muestra «Organizar un taller». El conversor busca el ID de la tarea principal en la misma lista. Si falta esa tarea o el ID es ambiguo, el título queda en blanco y el ID se exporta igualmente.

El CSV usa encabezados en inglés y conserva códigos de estado como `needsAction` y `completed`. Incluye las tareas completadas y conserva las eliminadas u ocultas si figuran en el archivo. Para excluirlas, filtra las columnas `Deleted` y `Hidden`. Se omiten las entradas que no tienen ni título, ni notas, ni ID.

## Fechas de vencimiento e inicio programado

El vencimiento y el inicio previsto pueden ser distintos. El CSV mantiene `Due` y `Scheduled start` en columnas separadas. Usa el inicio marcado como actual o, si no lo hay, el primero disponible. Las fechas conservan sus zonas horarias originales. El archivo refleja los datos en el momento de la exportación y no recrea los recordatorios periódicos.

Importa el CSV con codificación UTF-8 y configura las columnas de ID y fechas como texto para evitar cambios automáticos. Se añade un apóstrofo al principio de los valores que podrían interpretarse como fórmulas. Revisa las notas privadas en el [editor de CSV](/es/tools/csv-editor/) antes de compartir el archivo o [convierte el CSV a XLSX](/es/tools/csv-to-xlsx-converter/) para obtener un libro de Excel.

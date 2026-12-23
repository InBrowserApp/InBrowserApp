## Cómo combinar archivos de texto en orden

Elige dos o más archivos o arrástralos juntos. Añade más archivos si lo necesitas y mueve cada uno hacia arriba o abajo. Ordena por nombre para colocar `part2.txt` antes de `part10.txt`. Revisa la vista previa y descarga un único archivo UTF-8. Los originales permanecen intactos.

## ¿Qué separador debo usar?

- **Salto de línea** inicia el siguiente archivo en una línea nueva. Si el texto anterior ya termina en un salto de línea, no se añade otro. Es útil para registros diarios o listas.
- **Línea en blanco** deja al menos una línea vacía entre secciones. Úsala para notas o capítulos Markdown.
- **Sin separador** une el texto directamente. Por ejemplo, los archivos con `sun` y `rise` producen `sunrise`.

Activa los encabezados con nombres de archivo para identificar el origen de cada sección. Se conservan los saltos de línea existentes. Los nuevos usan LF. Con encabezados activados, cada uno empieza en su propia línea incluso sin separador.

## Codificación de texto y límites

Añade hasta 100 archivos que sumen 20 MiB. Usa UTF-8 o UTF-16 con marca de orden de bytes (BOM). La herramienta elimina la BOM inicial de cada archivo y escribe UTF-8 sin BOM. Para codificaciones antiguas, usa primero el [convertidor de codificación de texto](/es/tools/text-encoding-converter/).

Esta herramienta combina texto plano. Para conservar un solo encabezado al añadir tablas, usa [unir archivos CSV](/es/tools/merge-csv-files/). Para restaurar partes binarias numeradas, usa el [divisor y unidor de archivos](/es/tools/file-splitter-joiner/).

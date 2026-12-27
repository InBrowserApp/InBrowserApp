## Tu año en libros

En la [página de exportación de Goodreads](https://www.goodreads.com/review/import), elige **Export Library**. Cuando esté lista la descarga, guarda `goodreads_library_export.csv` y ábrelo aquí. Usa el archivo original para evitar que una hoja de cálculo cambie las fechas. Tus reseñas y notas privadas permanecen en el navegador.

Compara los libros de distintos años y elige un año para ver los doce meses, incluidos aquellos sin libros terminados. Copia el resumen para tu diario de lectura o usa la [calculadora de planes de lectura](/es/tools/reading-plan-calculator/) para planificar tu próximo libro.

## ¿Qué libros cuentan?

Cada fila con `read` en `Exclusive Shelf` cuenta una vez, aunque `Read Count` sea mayor. La exportación no incluye una fecha distinta para cada relectura. Un libro sin `Date Read` válido cuenta en el total y aparece en **Sin fecha de finalización**. La fecha en que añadiste un libro a la biblioteca puede ser varios años anterior y nunca se usa como sustituto.

Por ejemplo, si terminaste dos libros en enero y un tercero no tiene fecha, el total es tres. Enero muestra dos. Comprueba las fechas en el [editor CSV](/es/tools/csv-editor/) si un año parece incompleto.

## Cómo se cuentan páginas, valoraciones y autores

El total de páginas suma los números enteros positivos de `Number of Pages`. Si los tres libros tienen 240, 310 y un número desconocido de páginas, el total es **550 páginas de dos libros**. La media usa `My Rating` de 1 a 5. Las valoraciones 5, 4 y 0 dan **4,5 de 5**, porque cero significa sin valorar.

La lista muestra hasta cinco nombres de `Author`, ordenados por libros leídos. Las distintas grafías cuentan por separado. Se excluyen los coautores que solo aparecen en `Additional Authors`.

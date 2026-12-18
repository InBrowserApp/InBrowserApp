## Convertir celdas de hoja de cálculo en una tabla HTML

Copia un rango de Excel o Google Sheets y pégalo aquí. También puedes abrir un archivo CSV o TSV en UTF-8. Las celdas de hojas de cálculo suelen usar tabulaciones. Si la vista previa divide un valor donde no corresponde, elige manualmente un delimitador. Se admiten comas, tabulaciones, puntos y comas y barras verticales.

Por ejemplo, el registro CSV `001,"Tea, green",4` tiene tres campos. Las comillas conservan la coma en el segundo campo. Los ceros iniciales de `001` permanecen intactos. Usa dos comillas dobles para una comilla literal dentro de un campo entrecomillado. Se omiten las líneas vacías, pero las celdas vacías cuentan. Cada registro necesita el mismo número de campos. Para corregir un campo ausente, usa el [editor CSV](/es/tools/csv-editor/).

## Crear encabezados significativos

Usa la primera fila para los nombres de columnas y la primera columna para las etiquetas de filas cuando identifiquen el resto de cada fila. El convertidor añade `scope="col"` o `scope="row"` a las celdas `<th>` correspondientes. Un `<caption>` breve puede identificar la tabla para usuarios de lectores de pantalla, por ejemplo, «Precios del café en euros». Consulta la [guía del W3C sobre tablas con dos encabezados](https://www.w3.org/WAI/tutorials/tables/two-headers/).

## Copiar el código o guardar una página

**Copiar HTML** copia solo la tabla para un sitio web o CMS. **Descargar HTML** guarda una página UTF-8 completa. La vista previa usa los estilos del sitio. La tabla generada no tiene estilos propios, por lo que puede heredar el CSS de tu página. Los saltos de línea entrecomillados se convierten en `<br>` y el texto como `<b>` se escapa en lugar de interpretarse como marcado.

La conversión se ejecuta en tu navegador. El límite de entrada es 64 KiB, 2.000 celdas y 50 columnas. Para un README de GitHub, prueba el [editor de tablas Markdown](/es/tools/markdown-table-editor/).

## Cómo convertir una tabla Markdown a CSV

Pega el Markdown original de un README, una nota o una respuesta de chat. También puedes abrir un archivo `.md` en UTF-8. Si hay varias tablas, elige una por los encabezados de sus columnas. La vista previa muestra hasta 10 filas. Al copiar o descargar se exporta toda la tabla elegida, incluida la fila de encabezados.

Esta tabla tiene dos columnas. En Markdown, los dos puntos alinean las cantidades a la derecha.

```markdown
| Producto  | Cantidad |
| --------- | -------: |
| Té, verde |        2 |
| Café      |        3 |
```

El CSV omite la fila de alineación. La coma del primer producto se conserva dentro del campo entre comillas.

```csv
"Producto","Cantidad"
"Té, verde","2"
"Café","3"
```

## ¿Por qué falta una tabla o aparecen columnas de más?

Usa tablas al estilo de GitHub con barras verticales, una fila de encabezados y una fila de separación con el mismo número de columnas. Deja una línea en blanco antes y después de la tabla para separarla del texto. Las tablas en bloques de código se consideran ejemplos. Quita los acentos graves que delimitan el bloque para convertir la tabla. Si copiaste una tabla tal como se ve en una página web, usa el [convertidor de tabla HTML a CSV](/es/tools/html-to-csv-converter/).

Escribe `A \| B` para conservar una barra vertical dentro de una celda. Pon una barra invertida delante de la barra vertical incluso en fragmentos de código en línea. El convertidor conserva el texto de los enlaces y del código en línea, elimina las marcas de énfasis y duplica las comillas dentro de los campos CSV.

## Abrir el archivo en una hoja de cálculo

La descarga incluye una marca de orden de bytes (BOM) UTF-8 para facilitar la lectura de las tildes y otros caracteres. Los valores que parecen fórmulas llevan un apóstrofo delante. Importa los identificadores como texto para conservar los ceros iniciales. Usa el [editor de CSV](/es/tools/csv-editor/) para cambiar valores o el [editor de tablas Markdown](/es/tools/markdown-table-editor/) para la conversión inversa.

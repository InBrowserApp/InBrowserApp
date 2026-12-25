## Cómo convertir una columna en una lista separada por comas

Pega una columna de códigos de producto de Excel o de Hojas de cálculo de Google. Si eliges **Un elemento por línea** como entrada y **Coma (,)** como salida, las tres líneas `0012`, `0085` y `0012` se convierten en `0012,0085,0012`. Se conservan el orden, los ceros iniciales y los duplicados.

Pulsa **Intercambiar separadores** para invertir el sentido de la conversión sin reemplazar el texto original. Para pegar los elementos en celdas distintas de una misma fila, elige **Tabulación** como separador de salida. Si quieres intercambiar las filas y las columnas de una tabla completa, usa la herramienta [Transponer filas y columnas de un CSV](/es/tools/csv-transposer/).

## ¿Cómo divido una lista si hay nombres que contienen comas?

Elige **Coma (,)** como entrada y **Un elemento por línea** como salida. La lista `"Lee, Sam",Robin` se divide en dos líneas. La primera contiene `Lee, Sam` y la segunda, `Robin`. Coloca las comillas de apertura al principio del campo. Para incluir comillas dobles dentro de un valor entrecomillado, escríbelas dos veces, como en `"Size ""M"""`.

Con la opción **Un elemento por línea**, el conversor lee cada línea como texto literal. Con los demás separadores, reconoce los campos entre comillas y combina las filas en orden. Si un elemento entre comillas ocupa varias líneas, elige otro separador de salida, como la coma, para conservarlo en un solo campo.

## Cómo conservar u omitir elementos vacíos

De forma predeterminada, el conversor quita los espacios al principio y al final de cada elemento y omite los elementos vacíos. Para conservar el campo vacío de `A,,C`, desactiva **Omitir elementos vacíos**. Para conservar también la sangría, desactiva **Quitar espacios iniciales y finales**. Usa el [Ordenador de líneas de texto](/es/tools/text-line-sorter/) para ordenar las líneas o eliminar duplicados.

Si el texto proviene de una fuente poco fiable, configura las celdas de la hoja de cálculo como texto sin formato antes de pegarlo. Algunas aplicaciones de hojas de cálculo interpretan los valores que empiezan por `=` como fórmulas.

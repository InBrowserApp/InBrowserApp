## Convertir registros XML en filas de hoja de cálculo

Pega XML o abre un archivo UTF-8. El convertidor propone un elemento repetido. Comprueba su ruta y número de coincidencias, elige coma, punto y coma o tabulación y descarga el resultado. El procesamiento permanece en el navegador.

Por ejemplo, con dos elementos `<item>` dentro de `<catalog>`, selecciona `/catalog/item` para obtener dos filas. Una entrada como `<item id="007"><name>Tea</name></item>` produce `item/@id` y `item/name` con los valores `007` y `Tea`. Importa la columna de ID como texto en la hoja de cálculo para conservar los ceros iniciales.

## ¿Cómo se tratan los campos XML anidados?

- Los nombres de elementos forman rutas separadas por `/`. Los atributos empiezan por `@`. Los prefijos de espacio de nombres permanecen en los nombres. Se omiten las declaraciones de espacios de nombres.
- Los campos repetidos usan columnas separadas como `item/tag` e `item/tag[2]`. Los valores ausentes y campos vacíos aparecen como celdas vacías. Las columnas siguen el orden de primera aparición de los campos.
- Elegir un elemento de fila más profundo excluye sus antecesores y hermanos. Por ejemplo, `/catalog/item/tag` da una fila por etiqueta, sin el ID del elemento.

## ¿Qué debo comprobar antes de abrir el CSV?

Los campos con separadores, comillas o saltos de línea se entrecomillan automáticamente. Para valores que podrían ejecutarse como fórmulas de hoja de cálculo, el convertidor ofrece un apóstrofo inicial, activado por defecto. Mantenlo activado para datos desconocidos.

CSV funciona mejor con registros regulares. No puede conservar el orden del texto mezclado con elementos hijos ni distinguir valores ausentes de vacíos. Para datos jerárquicos, prueba el [convertidor de XML a JSON](/es/tools/xml-to-json-converter/). Para editar la tabla resultante, abre el [editor CSV](/es/tools/csv-editor/).

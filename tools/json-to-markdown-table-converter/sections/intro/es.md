## Convierte un array JSON en tabla Markdown

Pega un array de objetos o abre un archivo JSON UTF-8. Cada objeto se convierte en una fila. Los campos que aparecen después en el array también reciben columnas. Revisa la vista previa y copia el Markdown en un README, issue o pull request de GitHub. También puedes descargar un archivo `.md`.

Por ejemplo, `[{"name":"Maya","score":0},{"name":"Leo"}]` crea dos filas con columnas `name` y `score`. La puntuación de Maya es `0`. La celda de Leo está vacía porque falta el campo. Un `null` explícito aparece como texto `null`. Los ID numéricos grandes conservan sus dígitos.

## Campos anidados y arrays

Con la expansión activada, `{"contact":{"city":"Oslo"}}` crea una columna llamada `contact.city`. Un punto en una clave literal se marca con una barra invertida para distinguirlo de una ruta anidada. Desactiva la expansión para conservar el objeto como JSON compacto. Los arrays siempre permanecen en una sola celda.

Si la respuesta contiene los registros dentro de un campo como `data`, copia solo ese array. Usa primero el [formateador JSON](/es/tools/json-formatter/) para examinar la estructura.

## ¿Qué ocurre con los caracteres Markdown?

El convertidor escapa barras verticales y caracteres de formato para que un valor como `A|B` permanezca en una celda. Los saltos de línea de las cadenas se convierten en `<br>`. La vista previa muestra los datos. Los detalles de renderizado, como enlaces automáticos, dependen del destino. Usa el [editor de tablas Markdown](/es/tools/markdown-table-editor/) para cambiar la alineación o editar celdas.

El procesamiento permanece en el navegador. La entrada se limita a 64 KiB, 50 columnas y 2.000 celdas de datos, incluidas las vacías.

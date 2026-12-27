## Convertir un array JSON en una tabla HTML

Pega un array de objetos o abre un archivo JSON en UTF-8. Cada objeto se convierte en una fila y cada campo en un encabezado de columna. Si una respuesta de API contiene la lista en un campo como `data`, usa el [formateador JSON](../json-formatter/) para encontrar y copiar solo el array.

Por ejemplo, `[{"name":"Maya","score":0},{"name":"Leo","team":"A&B"}]` produce dos filas y tres columnas. La puntuación de Maya sigue siendo `0`. La puntuación ausente de Leo deja una celda vacía. Un `null` explícito aparece como texto. Los ID numéricos largos conservan todos sus dígitos.

## Cómo se convierten los campos anidados en columnas

Con la expansión activada, `{"contact":{"city":"Oslo"}}` crea una columna llamada `contact.city`. Un punto literal en el nombre de un campo recibe una barra invertida para distinguir las dos rutas. Desactiva la expansión para conservar cada objeto anidado como JSON compacto. Los arrays siempre permanecen en una sola celda.

## Copiar la tabla o descargar una página

Revisa la vista previa y copia el fragmento `<table>` en el código fuente HTML de un informe o una entrada de blog. Los encabezados de columna usan `<th scope="col">` para que los lectores de pantalla puedan asociarlos con las celdas de datos. El convertidor escribe `A&B` como `A&amp;B`, trata las etiquetas como texto y convierte los saltos de línea en `<br>`. El CSS de tu sitio controla la apariencia.

Descarga el archivo HTML independiente para abrirlo directamente en el navegador. Para un README, usa [JSON a tabla Markdown](../json-to-markdown-table-converter/). Para celdas de hoja de cálculo, usa [CSV a tabla HTML](../csv-to-html-table-converter/).

La conversión se realiza localmente. Los límites son 64 KiB de entrada UTF-8, 50 columnas y 2.000 celdas de datos, incluidas las vacías.

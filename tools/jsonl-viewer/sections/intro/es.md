## ¿Qué son JSONL y NDJSON?

JSON Lines (JSONL) y JSON delimitado por saltos de línea (NDJSON) guardan un valor JSON completo en cada línea. Las aplicaciones suelen escribir un objeto por cada entrada del registro, evento o fila exportada. También se admiten matrices, cadenas de texto, números, valores booleanos y `null`. Como cada línea es independiente, los programas pueden leer o añadir registros a medida que llegan. Por eso este formato es habitual en registros estructurados, flujos de eventos, exportaciones de bases de datos y conjuntos de datos para aprendizaje automático.

## Cómo abrir un archivo JSONL y buscar en él

Abre o arrastra un archivo local `.jsonl`, `.ndjson`, `.log` o de texto, o pega su contenido en el cuadro de origen. El visor comprueba cada línea en cuanto dispone del contenido. Selecciona un registro para ver su JSON formateado o copia el texto original. La búsqueda comprueba los nombres de los campos y sus valores tal como aparecen en el original, sin distinguir mayúsculas de minúsculas. Los números de línea corresponden al archivo original aunque busques o cambies de página.

Los archivos y el texto pegado se procesan localmente en tu navegador.

## Cómo encontrar y corregir líneas no válidas en NDJSON

Selecciona **Solo errores** para ver juntas las líneas que contienen errores. Despliega una línea para consultar el mensaje de análisis y el texto original. El número de línea indica dónde encontrarla en tu editor. Mientras corriges los errores, puedes seguir consultando los registros válidos.

Entre las causas habituales están los registros incompletos, las claves sin comillas, las comas al final y los registros repartidos en varias líneas. Usa texto UTF-8 con un valor por línea. Se admiten los saltos de línea LF y CRLF de Windows. Las líneas en blanco se marcan como errores y se permite un salto de línea al final del archivo. La validación comprueba la sintaxis JSON de cada línea. Los registros pueden tener campos distintos y la herramienta no comprueba su conformidad con un esquema JSON Schema.

## Cuándo usar el formateador JSON

Usa el [Formateador JSON](../json-formatter/) para un único documento JSON, como una respuesta de API con sangría o una matriz con varios objetos. Usa este visor si cada línea del archivo contiene un registro independiente, sin comas entre las líneas ni una matriz que las englobe.

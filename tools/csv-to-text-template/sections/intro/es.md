## Cómo generar texto a partir de filas CSV

Pega un rango de una hoja de cálculo o abre un archivo CSV o TSV UTF-8. Incluye los nombres de columna en la primera fila. Escribe tu mensaje y selecciona una columna para insertar su marcador en el cursor. Cada fila rellena la misma plantilla una vez, en el orden original.

Por ejemplo, empieza con esta tabla.

```csv
Name,Order
Mina,0042
Alex,0075
```

Con `Hola {{Name}}, tu pedido {{Order}} está listo.`, el primer mensaje dice **Hola Mina, tu pedido 0042 está listo.** El siguiente usa Alex y 0075. Elige una línea en blanco entre avisos o un solo salto de línea para una lista de productos. Copia los resultados o descarga un archivo TXT.

## Cómo funcionan los marcadores

Los nombres de columna distinguen mayúsculas y minúsculas. Se eliminan los espacios alrededor del nombre. Se permiten espacios internos, como en `{{First name}}`. Mantén los encabezados únicos y evita llaves y saltos de línea en ellos. Las celdas vacías no insertan nada. Los valores siguen siendo texto, por lo que se conservan los ceros iniciales y un valor que contiene otro marcador nunca se expande de nuevo.

Usa comillas en las celdas CSV que contienen comas o saltos de línea. Se omiten las líneas vacías entre registros. Si las columnas no son correctas, comprueba el separador o corrige los datos en el [editor CSV](/es/tools/csv-editor/).

## Combinación de correspondencia en texto plano

Úsala para recordatorios, descripciones de catálogo o listas de referencia. El procesamiento permanece en el navegador. La herramienta no envía mensajes ni ejecuta código de plantilla. Revisa la salida antes de compartirla. Para crear un documento con formato separado por fila, usa el [rellenador de plantillas Word](/es/tools/word-template-filler/).

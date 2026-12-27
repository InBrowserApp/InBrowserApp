## Cómo convertir CSV a JSON Lines

Pega un rango de una hoja de cálculo o abre un archivo CSV o TSV en UTF-8. Comprueba el separador detectado en la vista previa. Por defecto, la primera fila proporciona las claves JSON. Cada encabezado debe ser único y no estar vacío. Si el archivo comienza con datos, desactiva la opción de primera fila para generar claves como `column1` y `column2`.

Cada registro se convierte en un objeto JSON independiente. Se omiten las líneas vacías y las celdas vacías permanecen como cadenas vacías. Pon entre comillas los campos que contengan un separador o un salto de línea. Un salto de línea dentro de un campo entrecomillado se escapa, por ejemplo como `\n`, para mantener el objeto en una línea. La conversión se ejecuta localmente en el navegador.

## Ejemplo con un código de producto

```csv
sku,title,qty
001,"Tea, green",2
002,Coffee,0
```

Con la detección de valores activada, las cantidades se convierten en números. El cero inicial mantiene cada código de producto como texto.

```jsonl
{"sku":"001","title":"Tea, green","qty":2}
{"sku":"002","title":"Coffee","qty":0}
```

Deja la detección desactivada para números de cuenta y otros identificadores. Por defecto, cada valor es una cadena. La detección reconoce números JSON y los literales en minúsculas `true`, `false` y `null`, incluso en campos CSV entrecomillados. El convertidor escribe directamente los valores numéricos, pero algunos lectores redondean los enteros grandes. Las fechas, las comas decimales y los valores rodeados de espacios siguen siendo texto.

## Cuándo usar JSONL o NDJSON

[JSON Lines](https://jsonlines.org/) y NDJSON separan los registros con saltos de línea. Las importaciones por lotes como BigQuery pueden leer un objeto a la vez. El archivo UTF-8 descargado no tiene marca de orden de bytes y termina con un salto de línea. La copia y la descarga incluyen todos los registros aunque la vista previa esté abreviada.

Usa el [visor JSONL](../jsonl-viewer/) para examinar registros individuales. Para una API que espera una sola matriz, elige [CSV a JSON](../csv-to-json-converter/). Para devolver los registros a una hoja de cálculo, usa [JSONL a CSV](../jsonl-to-csv-converter/).

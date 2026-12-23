## Cómo convertir CSV a XML

Pega un rango de una hoja de cálculo o abre un archivo CSV o TSV UTF-8. Comprueba el separador detectado en la vista previa. Mantén activada la opción de encabezado si la primera fila contiene nombres de columnas. De lo contrario, la primera fila se convierte en datos y las columnas se llaman `column1`, `column2`, etc.

El elemento raíz contiene el documento. Cada fila de datos se convierte en un elemento hijo. Para un catálogo de productos, cambia `rows` por `catalog` y `row` por `product`. Con el encabezado `sku,title`, el registro `001,"Tea & coffee, 2 kg"` produce este XML.

```xml
<catalog>
  <product>
    <sku>001</sku>
    <title>Tea &amp; coffee, 2 kg</title>
  </product>
</catalog>
```

## ¿Qué ocurre con nombres de columna inusuales?

Los encabezados únicos como `sku` se convierten en nombres de elementos. Si algún encabezado está vacío, repetido o fuera de las reglas de nombres admitidas, cada valor usa un elemento field, por ejemplo `<field name="Unit price">12.50</field>`. Esto conserva la escritura y el orden de las columnas. Cambia los encabezados en el [editor CSV](/es/tools/csv-editor/) si tu importador requiere etiquetas específicas.

## Preparar una importación

Los valores permanecen como texto. Las celdas vacías producen elementos vacíos. Entrecomilla los campos con el separador o saltos de línea y duplica las comillas internas. Se omiten las líneas vacías. Cada registro necesita el mismo número de campos.

La conversión se realiza localmente. La entrada se limita a 256 KiB, 100 columnas y 50.000 celdas. La salida XML se limita a 2 MiB. Para un esquema requerido, comprueba el resultado con el [validador de esquemas XML](/es/tools/xml-schema-validator/). Para extraer filas de un documento existente, usa [XML a CSV](/es/tools/xml-to-csv-converter/).

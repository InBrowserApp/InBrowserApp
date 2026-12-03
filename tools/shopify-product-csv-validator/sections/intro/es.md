## Revisar un CSV de productos de Shopify antes de importarlo

Abre el CSV que vas a importar o pégalo en **CSV de productos**. Elige **Agregar productos nuevos** o **Actualizar productos existentes**. El validador indica la fila de la hoja de cálculo y qué debes cambiar. Abre **Probar ejemplo** para ver una variante duplicada y un precio no válido. El CSV se procesa en tu navegador.

## Corregir encabezados y agrupar filas de variantes

Los productos nuevos necesitan la columna `Title`. Para agregar variantes o actualizar productos también se requiere `URL handle`. El validador reconoce encabezados antiguos habituales como `Handle` y `Variant Price`. Conserva los encabezados de tu exportación de Shopify, separa las columnas con comas y guarda el archivo en UTF-8.

Mantén juntas todas las filas de un producto con el mismo identificador. Coloca el título en la primera fila y asigna a cada variante una combinación diferente de valores de opciones. Por ejemplo, una camisa puede tener una fila `Black` y otra `Blue` bajo el mismo identificador. Para agregar otra imagen, usa una fila que solo contenga el identificador y los datos de la imagen del producto.

## Consultar el informe y volver a revisar

Busca en la hoja de cálculo el número de fila indicado, contando el encabezado como fila 1. Corrige primero los errores y después revisa las advertencias que pueden depender de la configuración de importación. Por ejemplo, cambia el precio `$19.99` por `19.99`. Guarda o pega el CSV corregido y ejecuta **Revisar CSV** de nuevo.

El validador revisa el archivo en sí. Shopify comprueba durante la importación la configuración de la tienda, los productos y variantes existentes y la disponibilidad de las imágenes. Consulta el [formato CSV de productos de Shopify](https://help.shopify.com/en/manual/products/import-export/using-csv) para ver las definiciones de columnas y un ejemplo de exportación.

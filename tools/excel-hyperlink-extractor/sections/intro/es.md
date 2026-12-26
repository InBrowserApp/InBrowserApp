## Cómo extraer hipervínculos de Excel

Elige un archivo `.xlsx` o `.xlsm` sin cifrar de hasta 32 MiB. Selecciona una hoja o busca por destino, dirección de celda o texto del enlace. Copia un destino, todas las coincidencias una por línea o descarga un CSV con hoja, celda, destino y texto. Los enlaces repetidos conservan sus ubicaciones originales.

Por ejemplo, un catálogo puede mostrar **Manual** en B7 mientras el destino real es `https://example.org/manual.pdf`. Exportar solo el texto visible perdería esa dirección. Un enlace interno como `#Prices!A1` apunta a una celda del mismo libro.

## ¿Qué enlaces se incluyen?

La herramienta lee enlaces insertados en celdas y fórmulas directas como `=HYPERLINK("https://example.org","Guide")` con un destino entre comillas. Un rango enlazado aparece una vez con el texto de la primera celda. Los valores guardados pueden diferir del formato mostrado en Excel. Las rutas relativas permanecen relativas.

Las fórmulas que construyen un destino desde otras celdas no se evalúan. Examínalas en el [extractor de fórmulas de Excel](../excel-formula-extractor/). Se excluyen enlaces en imágenes y formas. Para direcciones en texto, pega las celdas en el [extractor de URL](../url-extractor/).

El procesamiento permanece en este navegador. Revisa los destinos antes de usarlos. Para evitar que el texto se interprete como una fórmula, al exportar a CSV se puede añadir un apóstrofo al inicio de un campo o tras un separador, incluso dentro de una dirección de destino. Para obtener la dirección original, cópiala de los resultados.

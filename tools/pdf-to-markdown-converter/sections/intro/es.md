## Cómo convertir PDF a Markdown

Abre un PDF con texto seleccionable. El conversor lee las páginas en tu dispositivo y muestra el código Markdown. Revisa los encabezados y las listas, y copia el resultado en tus notas o descarga un archivo `.md` en UTF-8. Puedes revisar el formato en la [vista previa de Markdown](../markdown-previewer/).

## Conserva las referencias de página en tus notas

Activa los números de página para insertar comentarios como `<!-- page: 3 -->` antes de cada página. Te permiten localizar una cita en el documento original y permanecen ocultos en la mayoría de las vistas Markdown. Desactiva la opción para obtener notas continuas. Esto cambia la vista previa, el texto copiado y el archivo descargado.

## ¿Qué PDF funcionan mejor?

Los informes, apuntes y artículos de una sola columna con una capa de texto dan los mejores resultados. El conversor estima los encabezados por el tamaño de la letra, une las líneas partidas y reconoce listas sencillas con viñetas y números. Escapa la puntuación Markdown en el código para que los corchetes y asteriscos literales sigan siendo legibles.

Las columnas pueden entremezclarse, las celdas de las tablas pueden quedar unidas y los encabezados o pies pueden repetirse. Compruébalos con el original. Para obtener filas y columnas editables, prueba [Extraer tablas de PDF](../extract-pdf-tables/). Se omiten imágenes, gráficos, archivos incrustados y estilos visuales.

## ¿Qué hago si falta una página?

Un escaneo puede contener solo una imagen. Se señalan las páginas sin texto principal extraíble. Usa [OCR para PDF](../pdf-ocr/) para añadir primero una capa con texto buscable y luego abre aquí el PDF resultante. Para obtener texto sin sintaxis Markdown, usa el [extractor de texto PDF](../pdf-text-extractor/).

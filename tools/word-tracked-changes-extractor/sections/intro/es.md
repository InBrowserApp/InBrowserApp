## Cómo exportar el control de cambios de Word a Excel

Elige un archivo de Word (`.docx`) que aún conserve las revisiones. Busca el nombre de un revisor, una frase o un tipo de cambio. **Copiar lista** copia los resultados como texto sin formato. **Descargar CSV** guarda todas las coincidencias, incluso las filas que aún no se muestran. Abre el CSV en Excel para ordenar por autor o fecha. El documento permanece intacto en tu dispositivo.

Si un revisor sustituye **30 días** por **45 días** en un contrato, Word puede registrar la eliminación de «30 días» y la inserción de «45 días» por separado. Busca **días** para ver ambas entradas. Al mover texto también pueden aparecer dos entradas, una en el origen y otra en el destino.

## Cómo interpretar la lista de revisiones

Cada fila corresponde a un fragmento de texto marcado por el control de cambios. Word puede dividir una misma modificación en varios fragmentos. El autor y la fecha se muestran tal como se guardaron y pueden quedar en blanco. La parte del documento es el nombre del archivo interno, como `word/document.xml`. En cada parte, los párrafos se cuentan desde uno, incluidos los vacíos y los de las celdas de tablas. El recuento es independiente de la numeración de páginas y listas.

Se lee el texto del cuerpo, los encabezados, los pies de página, las notas al pie y las notas al final. Se omiten los cambios de formato, los estructurales como la eliminación de una fila de tabla y los comentarios. Una lista vacía no garantiza que el archivo esté libre de revisiones. Para ver las observaciones de los revisores, [extrae los comentarios de Word](/es/tools/word-comment-extractor/).

## ¿Se pueden recuperar los cambios aceptados?

Al aceptar o rechazar un cambio y guardar el documento, Word suele eliminar el registro de la revisión. Si tienes ambas versiones, puedes [comparar los documentos de Word](/es/tools/compare-word-documents/) para ver las diferencias de redacción. Para preparar una copia que puedas compartir, consulta las opciones de [limpieza de documentos de Word](/es/tools/word-document-cleaner/).

Algunos campos del CSV pueden llevar un apóstrofo de protección para que la hoja de cálculo no los interprete como fórmulas. Revisa el archivo antes de compartirlo, ya que puede contener texto eliminado y nombres de revisores.

## Cómo convertir una hoja de cálculo en un mazo de Anki

Copia dos columnas de Excel o Google Sheets y pégalas aquí. La primera será el anverso de cada tarjeta y la segunda el reverso. También puedes abrir un CSV o TSV en UTF-8. Si la primera fila contiene nombres de columnas, selecciona la opción para omitirla.

Por ejemplo, `Capital of Japan?,Tokyo` crea una tarjeta que pregunta por la capital de Japón y revela Tokio. En un archivo separado por comas, encierra entre comillas dobles un campo que contenga una coma, como en `"Paris, France",Europe`. Para incluir un salto de línea dentro de un campo, entrecomilla todo el campo. Comprueba la vista previa antes de descargar.

## Importar el archivo .apkg

Pon nombre al mazo y descarga el paquete. Ábrelo en Anki o elige **Archivo → Importar** en Anki Desktop. El paquete contiene una tarjeta básica por cada fila de datos. El anverso y reverso ya están asignados, así que no necesitas elegir un separador en Anki.

Cada descarga nueva crea un conjunto de notas independiente. Importar paquetes recién generados con el mismo contenido puede crear duplicados. Este conversor solo admite texto sin formato. No incorpora archivos multimedia, interpreta HTML ni crea tarjetas inversas. Usa hasta 256 KiB y 5000 tarjetas.

Para elegir dos columnas de una tabla mayor, usa el [editor CSV](../csv-editor/). Para estudiar de inmediato en el navegador, prueba el [creador de tarjetas](../flashcard-maker/).

## Exportar el historial de YouTube a Excel

En Google Takeout, selecciona YouTube y YouTube Music e incluye el historial. Elige JSON si quieres marcas de tiempo más fáciles de ordenar. Descarga y descomprime el archivo. En la carpeta del historial, elige `watch-history.json` o `watch-history.html`. El nombre puede estar traducido. Usa el historial de reproducciones, no el de búsquedas.

Comprueba la vista previa y descarga el CSV. Impórtalo en Excel como UTF-8 con comas como delimitador. Configura las columnas de identificador y hora como texto para conservar los valores originales. Para obtener un libro de Excel, usa [CSV a XLSX](../csv-to-xlsx-converter/).

## ¿Qué representa cada fila?

Cada entrada con un enlace de YouTube reconocido genera una fila en el orden del archivo. Si viste un vídeo tres veces, obtendrás tres filas. Agrupa por `video_id` para contar visualizaciones repetidas o por `channel` para ver los canales más frecuentes. Una entrada no indica cuánto tiempo viste el vídeo.

- `watched_at` conserva la hora exportada. JSON suele incluir una marca UTC. HTML puede mostrar una fecha local y zona horaria.
- `video` conserva el título enlazado en HTML o el texto de actividad registrado en JSON, que puede incluir una palabra como «Visto». `video_url` conserva el enlace.
- `channel` y `channel_url` quedan vacíos si faltan. Se omiten las entradas sin un enlace de vídeo utilizable, incluidos algunos vídeos eliminados.

## Antes de compartir el CSV

El conversor funciona localmente y nunca abre enlaces. Antepondrá un apóstrofo a las posibles fórmulas de hoja de cálculo (`video_id = '-abcdefghij`). Los títulos y enlaces aún pueden revelar intereses privados. Revisa el archivo en el [editor CSV](../csv-editor/) antes de compartirlo.

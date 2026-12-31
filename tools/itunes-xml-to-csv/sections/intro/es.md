## Cómo exportar una biblioteca o playlist en XML

En Música en el Mac, elige **Archivo → Biblioteca → Exportar biblioteca**. Para exportar una sola playlist, selecciónala, elige **Archivo → Biblioteca → Exportar playlist** y selecciona XML como formato. También puedes abrir una copia de seguridad antigua de iTunes Music Library.xml. Si tienes una base de datos .itl de iTunes o un paquete .musiclibrary, primero debes exportarlo en XML.

Elige el archivo XML, revisa las canciones y descarga el CSV. No necesitas iniciar sesión ni disponer de los archivos de audio. Para una lista M3U o M3U8, usa el [convertidor de M3U a CSV](../m3u-to-csv-converter/).

## ¿Por qué puede variar el número de filas?

Si eliges todas las canciones, obtendrás una fila por cada entrada del diccionario Tracks, en el orden del XML. Si seleccionas una playlist, se sigue el orden de sus identificadores de canción. Por ejemplo, los identificadores 42, 7 y 42 generan tres filas aunque solo haya dos canciones distintas. Las referencias a canciones que faltan se cuentan y se omiten. Para las playlists inteligentes se usan los elementos guardados en el XML sin volver a aplicar las reglas.

## Cómo leer el CSV en Excel

Ordena por número de reproducciones para ver qué escuchas más o por fecha de adición para revisar las últimas canciones añadidas. Un campo vacío indica que el XML no incluía ese dato. Una valoración de 80 en la escala de 0–100 equivale a cuatro estrellas de cinco. La duración se expresa en milisegundos, por lo que 180000 equivale a tres minutos.

Importa el CSV en UTF-8 con la coma como separador y trata los identificadores como texto. Las celdas que parecen fórmulas se protegen con un apóstrofo. Se excluyen las rutas locales, pero tu historial de escucha puede revelar información personal. Revisa el archivo antes de compartirlo o [convierte el CSV en un libro de Excel](../csv-to-xlsx-converter/).

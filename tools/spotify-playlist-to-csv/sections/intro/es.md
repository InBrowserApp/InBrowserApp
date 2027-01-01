## Cómo exportar listas de reproducción de Spotify a CSV

Inicia sesión en Spotify y abre la configuración de privacidad. En la sección de **descarga de datos**, solicita el paquete **Datos de la cuenta**. Cuando la descarga esté lista, abre el ZIP aquí. Si ya lo has descomprimido, selecciona juntos todos los archivos de listas de esa misma descarga, como `Playlist1.json` y `Playlist2.json`. Ni la URL de una lista pública ni un archivo del historial de reproducción contienen los datos necesarios.

Elige todas las listas o una sola y descarga el CSV. El archivo refleja los metadatos en el momento de la exportación. No contiene audio ni modifica nada en Spotify. Los archivos se procesan en tu navegador. Revisa los nombres de las listas y los títulos antes de compartir la hoja de cálculo.

## Cómo se conserva el orden de las listas

Cada elemento ocupa una fila, incluidas las canciones repetidas. Si una canción aparece en primera y cuarta posición, el CSV conserva ambas. Para recuperar el orden original después de ordenar la tabla, aplica un orden numérico ascendente primero por `playlist_number` y después por `position`. El número de lista distingue las listas con el mismo nombre dentro de esta conversión.

El archivo incluye títulos, artistas o programas de pódcast, álbumes, fechas de incorporación y URI de Spotify cuando están disponibles. Las exportaciones antiguas y las canciones locales pueden tener menos detalles. Los campos sin datos quedan en blanco. Un elemento no reconocido conserva su posición con el tipo `unknown`. Las listas vacías no generan filas. Para ver lo que escuchaste, [convierte el historial de reproducción de Spotify a CSV](/es/tools/spotify-history-to-csv/).

## Abrir el archivo en Excel o en Hojas de cálculo de Google

Si las columnas no se separan automáticamente, importa el archivo en UTF-8 con la coma como delimitador. Un apóstrofo protege el texto que podría ejecutarse como fórmula. Para contar cuántas veces aparece una canción entre las listas, agrupa por `spotify_uri` y excluye los valores vacíos. Usa el [conversor de CSV a XLSX](/es/tools/csv-to-xlsx-converter/) para guardar un libro de Excel.

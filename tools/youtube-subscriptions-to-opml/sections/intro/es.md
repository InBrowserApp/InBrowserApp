## Cómo exportar tus suscripciones de YouTube a un lector RSS

En Google Takeout, selecciona YouTube y YouTube Music. En la lista de datos incluidos, elige las suscripciones. Crea la exportación, descarga el archivo y descomprímelo. Abre aquí el archivo `subscriptions.csv` de la carpeta principal. Los nombres de archivos y carpetas pueden variar según el idioma de tu cuenta.

Usa el CSV original con las columnas de ID, URL y título del canal, en ese orden. La herramienta lee el archivo extraído en tu navegador. No inicia sesión en tu cuenta, no sube la lista ni solicita las páginas de los canales.

## Selecciona canales y descarga el OPML

Al principio están seleccionados todos los canales válidos. Busca por nombre o ID del canal y desmarca los que quieras excluir. Para exportar solo unos pocos, borra la búsqueda, deselecciona todas las coincidencias y marca los que quieras. La selección se conserva al cambiar la búsqueda.

Descarga el archivo OPML y usa la opción de importación de tu lector RSS. Las fuentes se agrupan en una carpeta llamada YouTube. Usa el [editor de OPML](../opml-editor/) para cambiarles el nombre o reorganizarlas. Si tu lector admite URL individuales, copia las direcciones seleccionadas, una por línea.

## ¿Qué ocurre con los duplicados y los canales que faltan?

Cada ID de canal único genera una URL de fuente RSS con el formato `https://www.youtube.com/feeds/videos.xml?channel_id=CHANNEL_ID`. El convertidor conserva la primera aparición de cada ID, usa el ID si el título está vacío y omite las filas sin un ID válido. No comprueba si el canal sigue disponible.

Un archivo OPML contiene una lista de suscripciones. No incluye vídeos ni modifica tu cuenta de YouTube. Para trabajar con los vídeos que has visto, usa el [convertidor del historial de reproducciones de YouTube a CSV](../youtube-watch-history-to-csv/).

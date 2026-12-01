## Cómo mostrar coordenadas de CSV y Excel en un mapa

Abre un archivo CSV, XLSX o XLS. Coloca los encabezados en la primera fila con contenido y separa la latitud y la longitud en columnas distintas. Si el libro tiene varias hojas, elige la que quieras usar. La herramienta reconoce encabezados como `latitude` y `longitude`. Si usas otros nombres, elige las columnas. Selecciona una columna de etiquetas para ver el nombre de un punto al consultarlo en el mapa. Si no puedes abrir un CSV, guárdalo como CSV UTF-8 en tu aplicación de hojas de cálculo y vuelve a intentarlo.

## Qué coordenadas se pueden representar

Usa latitud y longitud WGS 84 en grados decimales. Por ejemplo, Nueva York tiene latitud `40.7128` y longitud `-74.0060`. La latitud va de −90 a 90 y la longitud de −180 a 180. Si la tabla usa X e Y, asigna X a la longitud e Y a la latitud. Las filas con coordenadas ausentes o no válidas aparecen en el contador Filas omitidas. Convierte las direcciones y las coordenadas proyectadas de este y norte antes de usarlas aquí.

## Qué se guarda en el archivo GeoJSON

Descarga los puntos del mapa como una colección de entidades GeoJSON (FeatureCollection). Las coordenadas se guardan en el orden longitud, latitud. Cada punto exportado incluye como propiedades los valores de la fila de origen. Puedes abrir el resultado en un SIG o en otro visor GeoJSON. El mapa y el procesamiento del archivo funcionan en el navegador.

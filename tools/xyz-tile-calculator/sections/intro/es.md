## Encontrar una tesela XYZ desde latitud y longitud

Introduce coordenadas decimales en orden latitud, longitud y elige el nivel de zoom. Para comprobar una entrada de caché sin conexión, cambia a la pestaña de tesela XYZ y pega una ruta como `18/232798/103246.png`. La calculadora usa Web Mercator y nunca solicita imágenes de mapas.

Por ejemplo, `35.6590699, 139.7006793` en Tokio con zoom 18 corresponde a `18/232798/103246`. La ruta TMS de la misma zona es `18/232798/158897`. Usa el [visor MBTiles](/es/tools/mbtiles-viewer/) o el [visor PMTiles](/es/tools/pmtiles-viewer/) para inspeccionar un archivo.

## ¿Por qué difieren las filas XYZ y TMS?

Con zoom `z`, el mundo tiene `2^z` columnas y otras tantas filas. Las columnas aumentan hacia el este. Las filas XYZ comienzan en el borde norte y aumentan hacia el sur. La cuadrícula TMS global de Web Mercator cuenta desde el sur, por lo que `TMS y = 2^z − 1 − XYZ y`.

Una quadkey codifica el recorrido por cuatro cuadrantes en cada nivel. Su longitud es igual al zoom. Conserva los ceros iniciales. En zoom cero la única tesela es `0/0/0` y la quadkey está vacía.

## Cómo interpretar los límites

El centro es el punto medio en el espacio proyectado convertido a latitud y longitud. Los límites indican grados WGS84 en orden oeste, sur, este, norte. Para metros proyectados, usa el [transformador de coordenadas](/es/tools/epsg-coordinate-transformer/).

En un borde interno se elige la tesela al este o al sur. La longitud −180° usa la primera columna y +180° la última. Las latitudes más allá de aproximadamente ±85,051129° se limitan al cuadrado Web Mercator. Consulta las [fórmulas de teselas de OpenStreetMap](https://wiki.openstreetmap.org/wiki/Slippy_map_tilenames).

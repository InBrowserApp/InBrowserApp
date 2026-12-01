## Cómo reproyectar archivos GeoJSON

Abre uno o varios archivos .geojson o .json. Deja «SRC de origen» en blanco para usar el sistema de referencia de coordenadas declarado en cada archivo. Si un archivo no lo declara, se usa WGS 84. Si conoces el SRC de origen, puedes introducirlo para aplicarlo a todo el lote. Indica un SRC de destino, pulsa «Reproyectar archivos» y descarga un resultado individual o el ZIP.

## Qué sistemas de coordenadas puedes usar

Elige un código EPSG habitual, como EPSG:4326 (WGS 84), EPSG:3857 (Web Mercator) o el de una zona UTM de WGS 84. También puedes introducir una cadena PROJ o una definición WKT compatible. La herramienta transforma los dos primeros valores de cada coordenada y conserva los valores de elevación o de medida si el archivo los incluye. En los sistemas geográficos, introduce primero la longitud y luego la latitud. En los proyectados, introduce primero el este y luego el norte.

## Cuándo elegir WGS 84 para el resultado

Usa EPSG:4326 para generar GeoJSON conforme a RFC 7946, con coordenadas de longitud y latitud. Si eliges otro destino, el GeoJSON resultante incluye la declaración del SRC para que puedas abrirlo en un SIG compatible. Los archivos, la transformación de coordenadas y la creación del ZIP se procesan en tu navegador.

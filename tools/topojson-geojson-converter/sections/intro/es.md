## Convertir TopoJSON a GeoJSON

Abre un archivo `.topojson` o `.json`. Exporta todos los objetos con nombre en una sola FeatureCollection de GeoJSON o elige un objeto para descargarlo por separado. El conversor reconstruye las coordenadas de cada entidad a partir de los arcos compartidos y aplica la transformación guardada en el TopoJSON.

## Convertir GeoJSON a TopoJSON

Abre una FeatureCollection, una Feature o una geometría independiente de GeoJSON. El conversor crea una topología TopoJSON con un único objeto con nombre y reutiliza los arcos de los límites compartidos. Las coordenadas conservan su precisión original y los atributos e identificadores de las entidades se guardan junto a sus geometrías. Las geometrías con valores de coordenadas adicionales, como la elevación, comparten arcos cuando coinciden sus trazados completos.

## Cuándo usar cada formato

TopoJSON agrupa las formas conectadas mediante arcos compartidos, algo útil en mapas con regiones contiguas y fronteras comunes. En GeoJSON cada entidad tiene sus propias coordenadas, que puedes usar en editores geográficos, herramientas SIG y mapas web. Prueba el ejemplo para ver distritos contiguos y un objeto independiente con estaciones.

## Previsualizar y descargar el resultado

El mapa muestra las entidades que tienen coordenadas geográficas. La descarga incluye toda la selección, incluidas las entidades que quedan fuera de la vista previa. La conversión usa las coordenadas del archivo y se ejecuta de forma local en tu navegador.

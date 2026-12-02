## Convertir un archivo MBTiles a PMTiles v3

Abre un archivo `.mbtiles` y descarga el archivo `.pmtiles` resultante. Antes de descargarlo, comprueba el formato y la cantidad de teselas, el intervalo de zoom y el tamaño del archivo de salida. Prueba el mapa del puerto incluido como ejemplo para ver cómo funciona la conversión. El archivo se procesa en tu dispositivo.

## Conservar las teselas de tu mapa

El conversor cambia la forma de agrupar las teselas y conserva el contenido y la cobertura del mapa. Admite teselas vectoriales MVT y teselas ráster PNG, JPEG, WebP o AVIF. También conserva la atribución, la información sobre las capas vectoriales y otros metadatos del mapa. Usa un archivo de un solo formato de tesela, de hasta 128 MiB y 100 000 teselas, con niveles de zoom entre 0 y 26.

## Usar el archivo PMTiles en la web

PMTiles guarda el índice de teselas y los datos del mapa en un solo archivo. Las herramientas de mapas como MapLibre pueden pedir solo los bytes de las teselas visibles a un servidor que admita solicitudes HTTP por intervalos de bytes. Abre el archivo resultante en el Visor de PMTiles para revisar el archivo antes de publicarlo.

## Cómo abrir un archivo PMTiles

Selecciona o arrastra un archivo local `.pmtiles` para abrir su mapa. El visor empieza cerca del centro guardado en el archivo o ajusta la vista a sus límites. Desplaza el mapa y cambia el zoom para explorar sus teselas. Usa **Ajustar a la cobertura** para volver al área que contiene el archivo o prueba el ejemplo para ver qué capas y atributos puedes consultar.

## Qué puedes ver en la vista previa

PMTiles v3 guarda las teselas de un mapa en un solo archivo. Puedes ver teselas ráster PNG, JPEG, WebP y AVIF o explorar teselas vectoriales de Mapbox (MVT) y de MapLibre (MLT). El visor usa un estilo básico para los datos vectoriales. Activa o desactiva capas para aislar un grupo de entidades y selecciona una entidad para consultar sus atributos.

## Cómo revisar un archivo antes de publicarlo

Consulta los límites geográficos, el formato de las teselas y los niveles de zoom para comprobar que el archivo cubra el área y el nivel de detalle que necesitas. El intervalo de zoom corresponde al archivo completo. Algunas áreas pueden quedar vacías o tener menos niveles si sus teselas se excluyeron al exportar. El archivo puede contener datos sin comprimir o comprimidos con gzip.

## Cómo se cargan las teselas a medida que las necesitas

El visor lee el índice de PMTiles y extrae del archivo las teselas necesarias a medida que te desplazas por el mapa. Así puede mostrar el mapa sin cargar el archivo entero en memoria. El archivo se queda en tu navegador y la vista previa usa sus teselas sin solicitar un mapa base externo.

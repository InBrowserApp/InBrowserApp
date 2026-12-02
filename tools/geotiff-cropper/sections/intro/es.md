## Recortar un GeoTIFF por extensión geográfica

Abre un GeoTIFF (`.tif` o `.tiff`) y dibuja un rectángulo arrastrando sobre la vista previa del ráster. Si ya sabes qué área necesitas, puedes introducir las coordenadas oeste, sur, este y norte. Comprueba la extensión de salida y las dimensiones en píxeles y descarga el GeoTIFF recortado. Prueba el ejemplo para practicar con un ráster de elevación pequeño.

## Introducir coordenadas en el sistema del ráster

Usa el sistema de referencia de coordenadas que aparece sobre los campos de extensión. En un sistema geográfico como EPSG:4326, X es la longitud e Y es la latitud, ambas en grados. En un ráster proyectado en UTM, X e Y son las coordenadas este y norte, en metros. La herramienta limita el recorte a la extensión del ráster e incluye los píxeles enteros que se solapan con el rectángulo. La extensión de salida indica los límites reales de esos píxeles.

## Conservar los datos del ráster original

El archivo recortado conserva el sistema de coordenadas, la resolución espacial, las bandas y el valor NoData del original. Usa compresión sin pérdida y se puede abrir en QGIS o en otro SIG. La herramienta admite GeoTIFF orientados con el norte arriba y con el sistema de coordenadas integrado. Los archivos se procesan en tu navegador.

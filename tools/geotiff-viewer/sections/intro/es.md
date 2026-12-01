## Cómo abrir un GeoTIFF

Elige un archivo .tif o .tiff o suéltalo en el visor. Si no tienes un archivo a mano, selecciona **Probar un ejemplo**. El ejemplo es un pequeño ráster de elevación generado para la demostración. La vista previa y los datos del ráster se procesan en tu dispositivo. El archivo nunca se sube a un servidor.

## Visualizar un ráster o una sola banda

En **Vista**, elige la imagen en color si está disponible o selecciona una banda. El visor distribuye los valores de la banda por toda la escala de grises para resaltar los detalles. En la vista previa de una sola banda, los píxeles que coinciden con el valor NoData del archivo se muestran transparentes. Para los rásteres grandes, la vista previa se genera mediante muestreo. Acerca la imagen para examinar los detalles y selecciona **Ajustar al ráster** para volver a verla completa.

## Exportar GeoTIFF a PNG

Elige la imagen en color o la banda que quieres compartir y selecciona **Descargar PNG**. El archivo incluye la vista previa renderizada completa, independientemente del nivel de zoom, y conserva las zonas transparentes. Las dimensiones junto al botón indican el tamaño del PNG. Los rásteres grandes se muestrean para generar una vista previa de hasta 1400 píxeles en el lado más largo. El PNG contiene los píxeles de la vista previa. Los valores originales del ráster, el sistema de referencia de coordenadas y la georreferenciación se conservan en el GeoTIFF.

## Leer los metadatos de GeoTIFF

Un GeoTIFF guarda un ráster junto con información sobre la ubicación de sus píxeles en la Tierra. Consulta las dimensiones en píxeles y el número de bandas para identificar el conjunto de datos. El sistema de referencia de coordenadas (SRC) y la extensión proceden de los metadatos del archivo. La extensión se expresa en el sistema de coordenadas original, que puede usar grados o unidades de proyección como metros. Un TIFF convencional también se puede abrir como imagen. Los metadatos espaciales ausentes aparecen como no disponibles.

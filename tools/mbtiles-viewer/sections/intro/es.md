## Cómo abrir un archivo MBTiles

Selecciona o arrastra un archivo `.mbtiles`. El visor abre la base de datos SQLite en el navegador. Al abrirla, el mapa se centra cerca del punto guardado en el archivo o se ajusta a la cobertura de las teselas. Desplaza el mapa y cambia el zoom para explorar las teselas. Usa **Ajustar a la cobertura** para volver al área del conjunto de datos. Prueba el ejemplo para ver capas vectoriales antes de abrir tu archivo.

## Imágenes ráster y teselas vectoriales

Los archivos ráster contienen imágenes listas para mostrarse, como teselas PNG, JPEG, WebP o AVIF. Los archivos vectoriales contienen teselas vectoriales de Mapbox (MVT, a menudo identificadas como PBF). El visor aplica un estilo sencillo de vista previa, por lo que los colores y las etiquetas pueden diferir del mapa original. Activa o desactiva las capas vectoriales para aislar entidades y selecciona una forma para ver sus atributos.

## Consultar los niveles de zoom y la cobertura

Los detalles del archivo muestran el formato de las teselas, los niveles de zoom disponibles y la extensión geográfica. Un área en blanco puede indicar que el archivo no contiene teselas para esa zona. Ajusta el mapa a la cobertura y prueba un nivel de zoom dentro del intervalo disponible para encontrar el área con datos. La cobertura y el zoom corresponden al archivo completo y algunas zonas pueden tener menos niveles de zoom.

## Abrir un mapa sin subirlo

Tu archivo MBTiles se queda en el navegador. El visor lee la base de datos SQLite en segundo plano. El tamaño de los archivos que puedes abrir depende de la memoria disponible en el navegador. La vista previa usa las teselas del archivo sin cargar un mapa base externo.

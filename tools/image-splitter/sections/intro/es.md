## Cómo dividir una foto en varias imágenes

Elige una imagen estática en PNG, JPEG o WebP, arrástrala a la página o pega una captura de pantalla. Al cambiar el número de filas o columnas, la vista previa se actualiza al instante. Puedes usar hasta 10 filas y 10 columnas.

- **Panorámica o carrusel.** Con una fila y tres columnas, una foto de 3240 × 1080 px se divide en tres cuadrados de 1080 px de lado.
- **Captura de pantalla larga.** Usa una columna y dos filas para separar la mitad superior de la inferior.
- **Cuadrícula de fotos.** Elige tres filas y tres columnas para obtener nueve imágenes.

Selecciona una parte para ver sus dimensiones exactas en píxeles y descargarla en PNG. El ZIP contiene todas las partes, numeradas de izquierda a derecha en cada fila, empezando por la superior. Los números y las líneas solo aparecen en la vista previa.

## ¿Qué pasa si las dimensiones no son divisibles entre el número de filas o columnas?

La imagen conserva su resolución original. Cada corte pasa entre dos píxeles, de modo que dos partes contiguas pueden diferir en un píxel. Al dividir una foto de 1000 px de ancho en tres columnas, obtienes anchos de 333, 334 y 333 px. Ningún píxel se pierde ni se repite en los bordes.

Para obtener partes idénticas en tamaño, usa antes el [recortador de imágenes](/tools/image-cropper/). Elige un ancho divisible entre el número de columnas y una altura divisible entre el número de filas. Para extraer gráficos de juegos con márgenes o espacios de separación, usa la herramienta para [crear y dividir hojas de sprites](/tools/sprite-sheet-tool/).

## Calidad de los archivos y privacidad

La imagen se procesa en tu navegador. El formato PNG conserva la transparencia y evita volver a comprimir la imagen en JPEG. Los archivos pueden ocupar más que el JPEG original. El límite de entrada es de 50 MiB y 40 megapíxeles. Las partes muy grandes pueden superar el tamaño máximo de lienzo que admite tu navegador. Para unir varias imágenes en una sola, usa el [combinador de imágenes](/tools/image-combiner/).

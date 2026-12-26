## Cómo posterizar una foto

Elige una imagen PNG, JPEG o WebP o prueba el ejemplo. Para un cartel o una referencia de pintura, empieza con **4 niveles por canal**. Prueba con 2 para destacar las formas o con 8 para conservar más detalles del rostro. Compara el resultado con el original a tamaño real antes de descargarlo.

## ¿Cuántos colores tendrá la imagen?

El rojo, el verde y el azul se redondean por separado al nivel más cercano. Con 4 niveles, cada canal puede valer 0, 85, 170 o 255. Por ejemplo, los valores RGB de un píxel cambian así: `(60, 150, 220)` → `(85, 170, 255)`. Hay **hasta 64 combinaciones RGB** posibles. El número real depende de la foto.

Incluso con 2 niveles puede haber 8 colores. Para crear puntos blancos y negros, prueba el [tramado de imágenes](../image-dithering/). Para obtener trazados editables, [vectoriza el resultado](../image-vectorizer/).

El PNG conserva las dimensiones en píxeles y la transparencia originales. El color de los bordes semitransparentes puede verse distinto sobre otro fondo.

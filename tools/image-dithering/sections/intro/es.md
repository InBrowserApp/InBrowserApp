## Convierte una foto en puntos blancos y negros

Elige un PNG, JPEG o WebP estático o prueba el ejemplo. Empieza con **100%** para conservar los matices de caras y cielos. Reduce la intensidad para obtener contornos más limpios en un logotipo. Al **0%**, un único umbral de brillo convierte cada píxel en blanco o negro.

Compara el resultado con el original y cambia al tamaño real para examinar el patrón de puntos. La vista ajustada puede parecer gris porque el navegador escala juntos los puntos vecinos. Descarga el PNG para conservar las dimensiones originales en píxeles.

## Cómo funciona el tramado Floyd–Steinberg

Cada píxel se compone sobre blanco y se convierte en un valor de brillo. Se sustituye por el valor blanco o negro más cercano. A máxima intensidad, la diferencia se distribuye entre cuatro píxeles vecinos aún sin procesar. El píxel de la derecha recibe 7/16 y los tres inferiores reciben 3/16, 5/16 y 1/16 de izquierda a derecha.

Por ejemplo, una zona de gris medio se convierte en una mezcla de puntos blancos y negros. Vista desde lejos, la trama sugiere un tono intermedio aunque el resultado solo contiene dos colores.

## Preparar imágenes para papel electrónico o impresión térmica

[Redimensiona primero la imagen](/tools/image-resizer/) a la resolución del dispositivo. Para una pantalla de 800 × 480 píxeles, prepara una imagen de 800 × 480 antes de aplicar el tramado. Cambiar el tamaño después puede difuminar el patrón y volver a introducir gris.

El PNG usa píxeles blancos y negros opacos. Su codificación puede usar más de un bit por píxel. Si tu software requiere un BMP de 1 bit, abre el PNG descargado en el [convertidor BMP](/tools/image-to-bmp-converter/) y elige la opción de 1 bit.

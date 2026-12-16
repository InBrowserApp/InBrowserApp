## Cómo mezclar dos colores

Elige dos colores o pega sus códigos HEX. Tanto `#09F` como `0099FF` dan el mismo azul. Mueve el control deslizante para ajustar la proporción del segundo color o selecciona una muestra para probar una proporción predefinida. Al 0 % obtienes el primer color y al 100 %, el segundo.

Para aclarar el fondo de un botón, mezcla un color de tu marca con blanco. Para oscurecerlo, prueba con negro. Comprueba el contraste con el texto antes de usar el resultado.

## Por qué cambia el resultado según el método

En **sRGB** se calcula la media ponderada de los valores codificados de los canales rojo, verde y azul. Una mezcla a partes iguales de `#FF0000` y `#0000FF` da `#800080` tras el redondeo. Es una forma práctica de obtener el punto medio entre dos códigos RGB.

En **sRGB lineal** se convierte cada canal a intensidad de luz antes de mezclar y luego se vuelve a codificar. A partes iguales, el blanco y el negro dan `#BCBCBC` en sRGB lineal y `#808080` en sRGB. La diferencia se aprecia mejor cuando los colores de partida son muy distintos.

## ¿Qué valor conviene copiar?

HEX y RGB representan el mismo color uniforme, redondeado a 8 bits por canal. Copia la expresión CSS si quieres modificar después el método o las proporciones. Por ejemplo, `color-mix(in srgb, #FF0000 75%, #0000FF 25%)` combina tres partes de rojo con una de azul. CSS puede conservar los valores fraccionarios de los canales hasta que se dibuja el color en pantalla.

Este mezclador trabaja con colores opacos de pantalla. Al mezclar pinturas influyen los pigmentos y la iluminación, así que las mismas proporciones pueden dar otro resultado sobre el papel.

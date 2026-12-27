## Cómo crear una textura sin costuras a partir de una foto

Elige una foto de cerca de piedra, arena, hierba o papel con iluminación uniforme. Alterna entre **Original** y **En mosaico** para comparar una repetición de 3 × 3 antes y después de la mezcla. Observa las uniones donde se encuentran cuatro esquinas. Usa **Una tesela** para comprobar la imagen que descargarás.

Empieza con un solapamiento del 20 %. Auméntalo si aún destaca una línea recta. Redúcelo si los detalles aparecen duplicados. La herramienta mezcla los bordes opuestos horizontal y verticalmente, incluida la transparencia. No puede alinear filas de ladrillos, eliminar una sombra intensa ni ocultar un objeto distintivo que se repite en cada tesela. [Recorta la imagen](../image-cropper/) primero para excluir esos elementos.

## ¿Por qué el PNG es más pequeño que mi imagen?

El solapamiento usa dos veces parte de la foto. En una foto de **1000 × 600 px** al 20 %, los bordes izquierdo y derecho comparten una franja de 200 px y los bordes superior e inferior una de 120 px. La tesela resultante mide **800 × 480 px**. Cada solapamiento se redondea a un píxel entero y tiene un mínimo de tres píxeles.

## Uso de la textura repetible

La descarga contiene una sola tesela PNG en todos los modos de vista previa. Para un fondo web, establece `background-repeat: repeat` en CSS. En un material 3D, usa la repetición en ambos ejes. Para una textura de altura en escala de grises, el [generador de mapas normales](../normal-map-generator/) puede conectar los bordes al calcular los detalles de la superficie.

## Convertir contornos SVG a DXF

Abre o suelta un archivo vectorial `.svg`, o prueba el ejemplo de la placa de montaje. Revisa la vista previa y las dimensiones de los contornos, elige milímetros o pulgadas y pulsa **Descargar DXF**. El DXF en formato ASCII contiene polilíneas editables que puedes abrir en un programa CAD para preparar diseños para una máquina de corte láser o una fresadora CNC.

## ¿Cómo se conserva la escala del SVG?

El conversor usa el tamaño de la página del SVG y su atributo `viewBox` para colocar la geometría. Las dimensiones en píxeles se convierten a razón de 96 píxeles por pulgada. Por ejemplo, un contorno de 96 píxeles de ancho se exporta con una anchura de 25,4 mm o 1 pulgada. Al cambiar de unidad se actualizan las coordenadas y la unidad del DXF sin alterar el tamaño físico. Comprueba las dimensiones en tu programa CAD o de corte antes de mecanizar la pieza.

## ¿Qué se convierte?

Los trazados, rectángulos, círculos, elipses, líneas y polígonos se convierten en polilíneas. Se aplican los atributos SVG `transform` de los grupos y los contornos cerrados se mantienen cerrados. Las curvas se aproximan mediante segmentos rectos cortos para que el archivo pueda abrirse en programas que trabajan con polilíneas. La vista previa muestra la geometría sin los colores, los rellenos ni el grosor de los trazos del SVG.

Convierte el texto y los símbolos vinculados en trazados en tu editor vectorial antes de abrir el SVG. Se omiten las imágenes de mapa de bits, el contenido con recortes o máscaras, los SVG anidados y las formas posicionadas mediante CSS. Para incluir la geometría que usa CSS, expórtala como trazados desde tu editor. Usa el [Visor de DXF](../dxf-viewer/) para revisar el dibujo exportado o el [Conversor de DXF a SVG](../dxf-to-svg-converter/) para hacer la conversión inversa.

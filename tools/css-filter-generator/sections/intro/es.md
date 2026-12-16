## Cómo aplicar filtros CSS a una imagen

Ajusta los deslizadores en el ejemplo o elige un PNG, JPEG o WebP sin animación de tu dispositivo. La imagen permanece en el navegador. Cambia al original para comparar el efecto y copia la declaración en una regla CSS para tu imagen. El archivo original no cambia.

Para una miniatura de producto más viva, prueba `filter: contrast(110%) saturate(125%);`. Para mostrar una imagen monocroma hasta que alguien pase el cursor, aplica `filter: grayscale(100%);` a la imagen y `filter: none;` al pasar el cursor. Mantén visible la información importante sin pasar el cursor en pantallas táctiles.

## Por qué importa el orden de los filtros

El navegador aplica las funciones de izquierda a derecha. Por ejemplo, `grayscale(100%) sepia(100%)` da un tono marrón cálido. Invertir el orden termina en una imagen en escala de grises. El generador usa el orden mostrado en los controles y omite los ajustes neutros. Restablecer devuelve `filter: none;`.

El 100 % es el valor neutro del brillo, el contraste y la saturación. Los valores más altos aumentan el efecto. La rotación de tono desplaza los colores según un ángulo, mientras que el desenfoque usa píxeles CSS. Los bordes desenfocados pueden extenderse más allá de la imagen. La vista previa los recorta en el marco.

## ¿A qué afecta un filtro CSS?

Un filtro en un contenedor también afecta a su texto y a sus elementos hijos. Aplica el filtro a la imagen para mantener nítidos los pies de foto. Para desenfocar el área detrás de un panel translúcido, usa `backdrop-filter` en el panel. Los efectos CSS son reversibles, así que no uses el desenfoque para ocultar información privada.

Para guardar los píxeles ajustados como PNG, usa el [ajustador de brillo y contraste de imagen](/es/tools/image-brightness-contrast/). Para cambiar el contorno visible, prueba el [generador CSS clip-path](/es/tools/css-clip-path-generator/).

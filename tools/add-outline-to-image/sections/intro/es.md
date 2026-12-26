## Cómo añadir un contorno blanco a un PNG

Arrastra un PNG o WebP estático con fondo transparente. Aparecerá un contorno blanco alrededor de la silueta. Ajusta el grosor entre 1 y 64 píxeles y elige un color o introduce un código hexadecimal de seis dígitos. Descarga el resultado como PNG. El patrón de cuadros indica transparencia y no se guarda.

Prueba el blanco en un logotipo para una página oscura, o un contorno oscuro para separar un producto claro de un fondo pálido. La vista previa se adapta a tu pantalla. La imagen descargada conserva sus píxeles en el tamaño original.

## ¿Por qué aumenta el tamaño del lienzo?

La herramienta añade a cada lado un espacio igual al grosor del contorno, para que incluso una forma que toca el borde tenga sitio. Una imagen de 600 × 400 px con un contorno de 12 px pasa a medir **624 × 424 px**. Los márgenes transparentes existentes se conservan. Usa primero [Recortar bordes transparentes](../transparent-image-trimmer/) para eliminar el espacio sobrante.

## ¿Qué ocurre con los huecos y los bordes suaves?

Los píxeles con al menos un 50 % de opacidad definen la forma. Una capa de color uniforme se extiende desde ella en todas las direcciones, con esquinas redondeadas y un borde exterior suavizado. La imagen original queda encima, por lo que el color del contorno puede verse a través de las zonas translúcidas. Los huecos y espacios estrechos pueden cerrarse al aumentar el grosor. Usa una línea más fina para mantener separados las letras y los detalles pequeños.

Un fondo blanco sigue siendo un fondo. Para una foto sin transparencia, empieza con el [eliminador de fondos](../image-background-remover/). Para un marco rectangular alrededor de toda la imagen, usa [Añadir borde a una imagen](../add-border-to-image/).

La herramienta funciona en el navegador con imágenes estáticas de hasta 6 megapíxeles y 6000 píxeles por lado. El resultado es un PNG rasterizado para uso digital o impresión. No incluye un trazado de corte vectorial.

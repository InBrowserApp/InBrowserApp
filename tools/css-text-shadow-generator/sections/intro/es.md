## Cómo añadir una sombra al texto

Elige una sombra suave, un resplandor o un efecto apilado. Escribe un encabezado y ajusta los colores del texto y del fondo para que coincidan con tu página. La vista previa usa esos colores, pero **Copiar CSS** solo copia la declaración `text-shadow`. Pégala dentro de la regla CSS del encabezado.

Por ejemplo, `text-shadow: 0 3px 6px rgb(0 0 0 / 30%);` coloca una sombra negra 3 píxeles debajo de las letras, con un radio de desenfoque de 6 píxeles y una opacidad del 30 %. El primer desplazamiento mueve la sombra hacia la derecha y el segundo hacia abajo. Los valores negativos la mueven hacia la izquierda o hacia arriba. Un radio de desenfoque de cero produce un borde nítido.

## Combinar sombras para crear un resplandor o un borde sólido

Añade hasta cuatro capas y selecciona una para editarla. La primera sombra de la lista separada por comas aparece delante de las demás, detrás del texto. Mueve una capa hacia delante para acercarla a las letras en el orden de dibujo.

Para crear un resplandor, pon ambos desplazamientos a cero y combina una sombra estrecha y brillante con otra más amplia y suave. Para un efecto apilado, usa desenfoque cero y aumenta ambos desplazamientos en cada capa sucesiva. Comprueba que las letras sigan siendo legibles al tamaño previsto.

## ¿Sombra de texto o sombra de caja?

La propiedad `text-shadow` sigue las letras y no tiene radio de expansión ni opción de sombra interior. Para sombrear el panel rectangular detrás del texto, usa el [Generador de sombras de caja CSS](/es/tools/css-box-shadow-generator/).

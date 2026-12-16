## Centrar elementos con CSS Flexbox

Elige el ejemplo centrado y copia el CSS. Aplica la clase `.container` al elemento padre o sustituye el selector por el tuyo. Sus hijos directos se convierten en elementos flexibles. Para centrar verticalmente un formulario de inicio de sesión, dale al padre altura adicional, por ejemplo `min-height: 100dvh` para ocupar toda la pantalla.

Con `flex-direction: row` en escritura horizontal, `justify-content` distribuye el espacio horizontalmente y `align-items` posiciona los elementos verticalmente. Cambia a `column` y los ejes se intercambian. El inicio de una fila sigue la dirección del texto del documento. Invertir una fila cambia el orden visual, pero la navegación por teclado sigue el orden del documento.

## Distribuir una barra de herramientas o ajustar etiquetas

Para una barra con dos grupos, `space-between` los lleva a extremos opuestos cuando hay espacio disponible. Un `gap` de 12px mantiene al menos 12 píxeles entre elementos vecinos. No añade relleno alrededor del contenedor. Si los hijos crecen hasta ocupar todo el espacio, cambiar `justify-content` puede no tener efecto visible.

Prueba el ejemplo de ajuste y cambia el número de elementos. Con `flex-wrap: wrap`, los elementos pasan a una nueva línea cuando dejan de caber. Usa `align-content` para colocar las líneas como grupo cuando sobra espacio en el eje transversal. No tiene efecto con `nowrap`.

Cada línea flexible distribuye el espacio de forma independiente. Si las tarjetas deben alinearse en columnas a través de varias filas, prueba el [generador CSS Grid](/es/tools/css-grid-generator/).

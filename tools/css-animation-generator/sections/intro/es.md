## Cómo crear una animación CSS con dos fotogramas clave

Elige un ajuste inicial y edita el inicio y el fin por separado. Para que una tarjeta aparezca poco a poco mientras sube, empieza con un desplazamiento vertical de 40 px y una opacidad del 0 %. Termina con 0 px y un 100 % de opacidad. Los desplazamientos positivos mueven el elemento hacia la derecha o hacia abajo. Una escala del 100 % conserva su tamaño original.

Ajusta la duración y la función de tiempo y reproduce la vista previa. Puedes pausarla para examinar el movimiento o reiniciarla para verlo desde el principio. Al cambiar un valor, la reproducción se detiene para mostrar el fotograma clave seleccionado. Usa «Restaurar ajuste inicial» para recuperar los valores del ajuste elegido.

## Cómo aplicar la animación a un elemento

Copia el CSS en tu hoja de estilos y añade la clase `animated` a un elemento, por ejemplo, `<div class="animated">Hello</div>`. La regla `@keyframes` define los dos estados. La propiedad abreviada `animation` los aplica a la clase. Para usar varias animaciones generadas en una página, asigna nombres únicos a cada clase y a cada regla de fotogramas clave y actualiza la referencia en la propiedad abreviada.

Mientras se aplica, la animación sustituye la transformación y la opacidad que tenga el elemento. Si la transformación ya sirve para colocar el elemento en la página, envuélvelo en un contenedor y anima el contenedor. El ejemplo supone una dirección de escritura de izquierda a derecha. Si se escribe de derecha a izquierda, el giro en CSS puede cambiar de sentido.

## Ritmo, repetición y reducción del movimiento

Usa `ease-out` para una entrada o `linear` para un giro a velocidad constante. Al reproducir la animación una sola vez, se conserva el último fotograma clave. En bucle, la animación vuelve de golpe al inicio tras cada repetición. En el modo de ida y vuelta, el sentido se invierte en cada pasada, por lo que el recorrido completo dura el doble del tiempo elegido.

La vista previa solo se reproduce cuando lo pides. La clase copiada solo inicia la animación de forma automática si se cumple `prefers-reduced-motion: no-preference`. Asegúrate de que el elemento se pueda usar sin animación y ofrece una forma de pausar el movimiento continuo en tu página.

Prueba el [generador de transformaciones CSS](/es/tools/css-transform-generator/) para explorar distintos orígenes de transformación o el [generador de curvas de Bézier cúbicas CSS](/es/tools/css-cubic-bezier-generator/) para crear una función de tiempo personalizada para tu hoja de estilos.

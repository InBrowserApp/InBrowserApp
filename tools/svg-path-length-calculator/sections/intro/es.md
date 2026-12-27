## Cómo medir un trazado SVG

Copia el texto dentro del atributo `d` de un solo elemento `<path>`. Pégalo sin las comillas exteriores. El navegador estima la longitud total en unidades de usuario SVG locales con `getTotalLength()`. La vista previa se ajusta sin cambiar las medidas. El cuadro delimitador indica la extensión geométrica antes del grosor del trazo, marcadores y transformaciones.

Prueba `M0 0 H3 V4 Z`. Los dos primeros lados miden 3 y 4 unidades. El comando de cierre `Z` añade una diagonal de 5 unidades y suma un perímetro de 12. Sin `Z` la longitud baja a 7.

## Encontrar un punto en una curva

Mueve el control para colocar un marcador en un porcentaje de la distancia total. Al 50 % del triángulo cerrado está a 6 unidades del inicio en `(3, 3)`. En una curva de Bézier, la mitad de la distancia puede diferir del punto con parámetro 0,5. El navegador usa `getPointAtLength()`. Un nuevo comando de movimiento inicia un subtrazado separado. El hueco no añade longitud, por lo que el marcador puede saltar.

## Usar la longitud para animar un trazo

Para un trazado continuo, establece `stroke-dasharray` y `stroke-dashoffset` a la longitud copiada y anima el desplazamiento hasta cero con [fotogramas clave CSS](/es/tools/css-animation-generator/). Usa valores sin unidad. Si el elemento define `pathLength`, usa esa escala para los valores de guiones. Cada subtrazado reinicia el patrón.

El mismo trazado puede parecer mayor o menor según viewBox, tamaño CSS y transformaciones. Una unidad de usuario no equivale necesariamente a un píxel de pantalla. Comprueba el diseño completo en el [visor SVG](/es/tools/svg-viewer/). Las curvas y arcos pueden producir estimaciones ligeramente distintas entre navegadores.

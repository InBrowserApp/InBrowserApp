## Cómo generar una transformación CSS

Mueve un deslizador o usa las flechas para cambios pequeños. Elige un pivote en la cuadrícula de nueve puntos y copia las declaraciones en una regla CSS. La vista previa reduce el zoom cuando es necesario para mantener visibles las cajas original y transformada. Este zoom es independiente de la escala de tu CSS.

Por ejemplo, estas declaraciones mueven una tarjeta 24 píxeles a la derecha y la giran 15 grados alrededor de su esquina superior izquierda.

```css
transform: translate(24px, 0px) rotate(15deg);
transform-origin: 0% 0%;
```

## ¿Por qué importa el orden de transformación?

El generador escribe las funciones en un orden fijo y omite las que no tienen efecto. Para seguir un punto del elemento, empieza por la derecha con `scale()`, `skewY()`, `skewX()`, `rotate()` y luego `translate()`. Poner la traslación al final de este cálculo mantiene el movimiento horizontal y vertical alineado con los ejes de la página. Intercambiar rotación y traslación puede cambiar la posición final.

## ¿Cómo funciona el origen de transformación?

El valor predeterminado de `transform-origin` es `50% 50%` para una caja HTML. El primer porcentaje se mide desde el borde izquierdo y el segundo desde el superior. Elige una esquina para girar el elemento como un panel con bisagra. Cambiar el origen no tiene efecto visible en una traslación por sí sola.

Una transformación cambia cómo se dibuja el elemento. Los elementos cercanos siguen usando su espacio original en la distribución. Para suavizar el cambio entre dos estados, prueba el [generador CSS de curvas Bézier cúbicas](/es/tools/css-cubic-bezier-generator/).

## Genera un tamaño fluido en CSS

Introduce dos anchos de la ventana gráfica y el tamaño que quieres en cada uno. Por ejemplo, asigna a un título `16px` con un ancho de `320px` y `32px` con uno de `1280px`. Copia la expresión `clamp()` generada en una propiedad que admita longitudes, como `font-size`, `padding` o `gap`.

## Cómo funciona la expresión clamp()

CSS recibe un mínimo, un valor preferido y un máximo. El valor preferido combina una parte fija con una parte en `vw` para interpolar entre los extremos. Fuera de ese intervalo, el tamaño se mantiene en el valor del extremo más cercano. Si quieres que se reduzca a medida que aumenta el ancho de la ventana gráfica, indica un tamaño final más pequeño. El primer argumento de CSS sigue siendo el tamaño numéricamente menor.

## Elige px o rem

Usa `px` si quieres expresar ambos límites en píxeles. Elige `rem` para que los límites sean relativos al tamaño de fuente raíz de tu sitio e introduce el que usa tu diseño. Con un tamaño raíz de `16px`, `24px` equivalen a `1.5rem`. Si cambia el tamaño de fuente raíz de la página, también pueden cambiar los valores efectivos y los anchos en los que se alcanzan los límites de una expresión en rem.

## Comprueba el resultado en varios anchos

Usa el control deslizante de la vista previa o introduce un ancho para comprobar el tamaño calculado en píxeles. Compara los dos extremos y un ancho intermedio. La vista previa aplica el tamaño raíz que elegiste. Si vas a usar la expresión para texto, pruébala en tu página con distintos anchos y niveles de zoom.

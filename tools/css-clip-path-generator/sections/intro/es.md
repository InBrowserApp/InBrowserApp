## Cómo crear una ruta de recorte CSS

Elige una forma inicial y arrastra sus puntos numerados. Selecciona un punto para ajustar sus coordenadas X e Y con los deslizadores, o selecciónalo y pulsa una flecha para moverlo un punto porcentual. Vuelve a elegir la misma forma inicial para restablecerla.

**Añadir punto** inserta un punto a mitad de camino hacia el siguiente, incluso en el borde de cierre del último al primero. Muévelo para crear una muesca o una nueva esquina. **Eliminar punto** elimina el punto seleccionado hasta que queden tres. Usa el selector de puntos para acceder a puntos superpuestos.

## Cómo funcionan las coordenadas del polígono

Copia la declaración en una regla CSS para una imagen, un banner u otro elemento. Por ejemplo, este triángulo tiene una punta en el centro del borde superior y una base a lo largo del borde inferior:

```css
clip-path: polygon(50% 0%, 100% 100%, 0% 100%);
```

Cada par indica la distancia horizontal desde la izquierda y la vertical desde arriba. El navegador conecta los puntos en orden y cierra el polígono. Si los bordes se cruzan, vuelve a colocar los puntos siguiendo el contorno. Los porcentajes se ajustan al ancho y alto del elemento, por lo que una vista previa cuadrada se estira en un banner ancho.

El recorte oculta el área exterior al polígono, incluido cualquier texto allí. La caja rectangular original sigue ocupando espacio en la distribución. Para esquinas redondeadas, prueba el [generador CSS de bordes redondeados](/es/tools/css-border-radius-generator/). Para rellenar la forma con una mezcla de colores, usa el [generador CSS de degradados](/es/tools/css-gradient-generator/).

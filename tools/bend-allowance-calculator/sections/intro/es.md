## De una pieza plegada a una chapa plana

Usa esta calculadora para un solo pliegue con radio interior constante. Introduce el espesor y el radio interior final en la misma unidad. El ángulo de plegado mide el giro desde la chapa plana. Si el plano indica el ángulo interior, réstalo de 180°.

Para obtener la longitud plana, prolonga las dos caras exteriores hasta su intersección imaginaria. Mide A y B desde esa esquina hasta cada extremo. Si ya conoces las dos longitudes rectas hasta los puntos de tangencia, suma directamente la longitud de desarrollo a esas medidas.

## Longitud de desarrollo y deducción de plegado

La fibra neutra conserva su longitud durante el plegado. El factor K es la distancia desde la superficie interior hasta esa fibra dividida por el espesor. Con espesor T, radio interior R y ángulo de plegado θ en radianes, la longitud del arco de esta fibra es la **longitud de desarrollo**.

- Longitud de desarrollo `BA = θ × (R + K × T)`
- Retroceso exterior de cada ala `S = (R + T) × tan(θ / 2)`
- Deducción de plegado `BD = 2 × S − BA`
- Longitud plana `L = A + B − BD`

Para un pliegue de 90° en chapa de 2 mm con radio interior de 3 mm y K = 0,4, la longitud de desarrollo es 5,969 mm y cada retroceso es 5 mm. Resta una sola vez la deducción de 4,031 mm de la suma de las alas exteriores de 50 mm y 30 mm. La chapa plana mide 75,969 mm.

## Elegir el factor K

El valor inicial de 0,4 es un ejemplo. El material, las herramientas y el método de conformado afectan al resultado. Usa una tabla de plegado del taller o comprueba una pieza de prueba antes de cortar una serie. Un ala más corta que el retroceso no puede alcanzar el punto de tangencia. Las herramientas pueden exigir un ala más larga.

Este modelo no incluye dobladillos ni varios pliegues. Una vez conocida la longitud plana, estima el [peso del metal](../metal-weight-calculator/) o planifica cortes repetidos con el [optimizador de cortes lineales](../linear-cut-list-optimizer/).

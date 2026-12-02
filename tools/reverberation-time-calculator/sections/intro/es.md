## Estima el tiempo de reverberación de una sala

El RT60 es el tiempo que tarda el nivel sonoro en bajar 60 dB después de que la fuente deja de emitir. Introduce el **Largo**, el **Ancho** y la **Altura** interiores de la sala rectangular en metros o pies. Asigna un coeficiente de absorción acústica al **Suelo**, al **Techo** y a las **Paredes**. Las estimaciones y las curvas de decaimiento se actualizan al cambiar los valores.

## Elige los coeficientes de absorción

Un coeficiente de 0 representa una superficie perfectamente reflectante. Un valor de 1 significa que la absorción es total. Consulta los datos de los productos para la misma banda de octava, por ejemplo, la de 500 Hz. El campo de las paredes representa las cuatro paredes. Si combinas materiales, calcula la media de los coeficientes ponderada por el área de cada uno. Para una sala de 6 × 4 × 2,7 m, con coeficientes de 0,15 para el suelo, 0,10 para el techo y 0,20 para las paredes, el área de absorción equivalente es de 16,8 m². El tiempo estimado es de aproximadamente 0,62 s con Sabine y 0,57 s con Eyring.

## Compara las estimaciones de Sabine y Eyring

Sabine estima el RT60 con `0,161 × V / A`, donde `V` es el volumen en metros cúbicos y `A` es la suma de las áreas de cada superficie multiplicadas por su coeficiente. Eyring usa `0,161 × V / [−S × ln(1 − A/S)]`, donde `S` es el área total de las superficies. Los valores son parecidos cuando la absorción media es baja y se alejan a medida que aumenta. Cada curva muestra el nivel relativo desde que la fuente deja de emitir hasta que llega a −60 dB.

## Entiende cómo funciona el modelo de la sala

Las dos fórmulas suponen que el sonido se propaga por toda la sala y que la absorción se distribuye entre sus superficies. El cálculo utiliza la absorción de las superficies en una sola banda de frecuencias. Se omite la absorción por el aire. En una sala real, el sonido puede decaer a ritmos diferentes según la frecuencia o el lugar, sobre todo cerca de una resonancia de baja frecuencia. Compara distintas opciones de tratamiento acústico con la estimación y comprueba el resultado final en la sala con una medición.

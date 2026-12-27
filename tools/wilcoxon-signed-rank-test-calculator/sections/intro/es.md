## Cuándo usar la prueba de rangos con signo de Wilcoxon

Compara dos mediciones de las mismas personas u objetos, como puntuaciones antes y después de una formación. Pega dos columnas sin encabezados y mantén cada par en la misma línea. Ordenar solo una columna rompe el emparejamiento. Para grupos independientes, usa la [prueba U de Mann–Whitney](../mann-whitney-u-test-calculator/), también llamada prueba de suma de rangos de Wilcoxon.

La prueba usa los signos y los tamaños relativos de los cambios. Supone pares independientes y una distribución simétrica de las diferencias. Bajo la hipótesis nula, esa distribución está centrada en cero. Para estimar el **cambio medio** y su intervalo de confianza, considera la [prueba t para muestras emparejadas](../paired-t-test-calculator/).

## Cómo interpretar las sumas de rangos

En el ejemplo, restar la primera puntuación de la segunda da 4, 2, −1, 5, 3, 1, 2 y 0. Elimina el cero y ordena las siete diferencias absolutas de menor a mayor. Los dos cambios de magnitud 1 comparten los rangos 1 y 2, por lo que cada uno recibe el rango 1,5.

El cambio negativo aporta 1,5 a W−. Los rangos de los cambios positivos suman W+ = 26,5. La suma menor es W = 1,5 y el valor p bilateral exacto es 0,046875. Al intercambiar las columnas se intercambian W+ y W−, mientras W y el valor p no cambian.

## Por qué los valores p pueden variar entre calculadoras

Para hasta 50 diferencias distintas de cero, esta calculadora cuenta todas las asignaciones de signos igualmente probables bajo la hipótesis nula y conserva los rangos empatados. En el ejemplo, 6 de 128 asignaciones dan una suma de rangos menor igual o inferior a 1,5. Con muy pocos pares, incluso los cambios en la misma dirección pueden dar un valor p grande.

Para muestras mayores, la calculadora usa una aproximación normal con varianza ajustada por empates y una corrección de continuidad de 0,5 hacia la media. Otros programas pueden conservar los ceros al asignar rangos u omitir la corrección. Un valor p pequeño indica evidencia contra la hipótesis nula. No mide el tamaño ni la importancia práctica del cambio.

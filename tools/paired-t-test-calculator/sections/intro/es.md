## Cuándo usar una prueba t pareada

Usa una prueba t pareada para comparar dos puntuaciones de un mismo estudiante, lecturas de dos instrumentos sobre los mismos objetos o mediciones de pares formados deliberadamente. Cada fila debe corresponder al mismo par. Ordenar las columnas por separado destruye esa relación. Para grupos independientes, usa la [prueba t para dos muestras independientes](../two-sample-t-test-calculator/).

Pega dos columnas numéricas sin encabezado. Cada fila contiene primero el valor anterior y después el posterior. Si falta una medición, revisa los datos originales. Nunca desplaces los valores restantes hacia arriba para llenar un hueco. La prueba solo utiliza pares completos.

## Ejemplo con puntuaciones antes y después

En el ejemplo, la primera puntuación pasa de 68 a 72, una diferencia de +4. Las ocho diferencias son 4, 2, −1, 5, 3, 1, 2 y 0. El aumento medio es de 2 puntos, con un intervalo de confianza del 95 % de aproximadamente 0,33 a 3,67 puntos.

La prueba da `t = 2,828` con 7 grados de libertad y un valor p bilateral de aproximadamente 0,0255. Al invertir las columnas cambian los signos de la diferencia media y del estadístico t. El intervalo pasa a ser aproximadamente de −3,67 a −0,33 y el valor p permanece igual.

## Fórmula e interpretación

En cada fila, resta la primera medición de la segunda. Sea `n` el número de pares, `d` la media de las diferencias y `s` su desviación estándar muestral. El error estándar es `s / √n`. Divide la diferencia media por ese error estándar para obtener `t`. El intervalo del 95 % se extiende a ambos lados de la media una distancia igual al valor crítico de t multiplicado por el error estándar, con `n − 1` grados de libertad.

La prueba supone que los pares son independientes. Con muestras pequeñas, comprueba que las **diferencias** sigan aproximadamente una distribución normal y no tengan valores atípicos extremos. Si todas las diferencias son idénticas, el error estándar es cero y no se puede calcular la prueba.

Bajo estos supuestos y con una diferencia media poblacional de cero, el valor p es la probabilidad de obtener un estadístico t al menos tan alejado de cero en cualquiera de las dos direcciones. Usa el cambio estimado y su [intervalo de confianza](../confidence-interval-calculator/) para evaluar la magnitud y la incertidumbre del efecto. Un valor p pequeño por sí solo no demuestra causalidad.

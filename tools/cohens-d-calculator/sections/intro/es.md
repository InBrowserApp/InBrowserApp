## ¿Cuánto difieren los grupos?

La d de Cohen expresa la diferencia entre dos medias en desviaciones estándar. Úsala para comparar grupos independientes medidos en la misma escala, por ejemplo dos clases que hacen el mismo examen. Introduce el tamaño, la media y la desviación estándar muestral de cada grupo. Si un artículo indica el error estándar de la media, multiplícalo por la raíz cuadrada del tamaño de la muestra para obtener la desviación estándar de una muestra aleatoria simple.

Supongamos que 20 estudiantes del grupo A obtienen una media de 85 puntos y 20 del grupo B, 80 puntos. Ambas desviaciones estándar muestrales son de 10 puntos. La diferencia de cinco puntos da `d = (85 − 80) / 10 = 0.5` y la g de Hedges es aproximadamente 0,4901. Intercambia los grupos para invertir ambos signos sin cambiar la magnitud. Un efecto positivo no es necesariamente deseable si las puntuaciones más bajas son mejores.

## Cómo se calculan la d de Cohen y la g de Hedges

La desviación estándar combinada es la raíz cuadrada de la media ponderada de las varianzas muestrales. El peso de cada grupo es su tamaño de muestra menos uno. La calculadora divide la media de A menos la de B entre esta desviación estándar. Si ninguno de los grupos presenta variación, no hay una escala por la que dividir.

La d de Cohen tiende a sobrestimar la magnitud del efecto poblacional en muestras pequeñas. La g de Hedges multiplica d por el factor de corrección `J(ν) = Γ(ν/2) / (√(ν/2) × Γ((ν−1)/2))`, donde Γ es la función gamma y `ν = nA + nB − 2`. A medida que crecen las muestras, las dos estimaciones convergen.

## Elegir la comparación adecuada

Una escala combinada es más fácil de interpretar cuando las poblaciones tienen una variabilidad similar. Valora el efecto frente a las diferencias relevantes en tu campo. El tamaño del efecto por sí solo no demuestra significación estadística. Usa la [prueba t de Welch](../two-sample-t-test-calculator/) para obtener un intervalo de confianza y contrastar la diferencia de medias.

Para observaciones en bruto, calcula primero la [desviación estándar muestral](../standard-deviation-percentile-calculator/) de cada grupo. Para puntuaciones antes y después de las mismas personas, usa una [prueba t pareada](../paired-t-test-calculator/) para evaluar los cambios.

## Comparar varias medias de grupos

Un análisis de varianza (ANOVA) de un factor compara un resultado numérico entre grupos independientes definidos por un factor. Por ejemplo, compare las notas de tres clases con distintos métodos de enseñanza. Pegue un grupo por columna, sin fila de encabezados. Cada grupo necesita al menos dos valores. Los tamaños pueden ser distintos. Las celdas vacías se omiten en su columna correspondiente.

## Interpretar la tabla ANOVA

En el ejemplo, los grupos son `1, 2, 3`, `3, 4, 5` y `5, 6, 7`. Sus medias son 2, 4 y 6. La hipótesis nula establece que todas las medias poblacionales son iguales.

La suma de cuadrados (SS) entre grupos es 24 y la suma dentro de los grupos es 6. Divida cada una por sus grados de libertad (df) para obtener su cuadrado medio (MS). Con tres grupos y nueve observaciones, los grados de libertad son 2 y 6. El cociente de los cuadrados medios da **F(2, 6) = 12** y un **valor p de cola derecha de 0,008**.

Eta cuadrado (η²) es la SS entre grupos dividida por la SS total. Aquí, 24 / 30 = 0,8, por lo que la pertenencia al grupo representa el 80 % de la variación observada. Esto por sí solo no establece causalidad.

## ¿Cuándo es apropiada esta prueba?

La prueba F clásica supone observaciones independientes, residuos aproximadamente normales y varianzas poblacionales iguales. Compare las desviaciones estándar muestrales y compruebe si hay valores atípicos, especialmente si los tamaños de los grupos difieren. Para dos grupos independientes con varianzas desiguales, use la [prueba t de Welch para dos muestras](../two-sample-t-test-calculator/). Para mediciones antes y después en las mismas personas, use la [prueba t pareada](../paired-t-test-calculator/).

Un valor p pequeño indica que al menos una media difiere. No identifica qué grupos difieren. Use un procedimiento de comparaciones múltiples como la prueba de Tukey para estudiar pares concretos.

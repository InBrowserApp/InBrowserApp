## Cuándo usar la prueba U de Mann–Whitney

La prueba U de Mann–Whitney, también llamada prueba de suma de rangos de Wilcoxon, compara dos muestras independientes según el orden de las observaciones. Por ejemplo, compara las valoraciones de satisfacción de dos grupos de clientes. Introduce cada respuesta una vez, incluso las puntuaciones repetidas. Usa la misma escala para ambos grupos.

La hipótesis nula es que ambos grupos proceden de la misma distribución. La prueba es sensible a la tendencia de un grupo a tener valores mayores. Interpretar una diferencia como un desplazamiento de las medianas requiere formas y dispersiones similares. Un valor p alto no demuestra que los grupos sean equivalentes.

## Interpretar U y el tamaño del efecto

Prueba A = `5 7 8 9 10` y B = `1 2 3 4 6`. De los 25 pares con una observación de cada grupo, A es mayor en 24. La calculadora da **U(A) = 24**, **U(B) = 1**, un valor p bilateral de aproximadamente **0.01587** y una correlación biserial de rangos de **0.92**.

Cada empate aporta medio punto a cada grupo. Algunas tablas solo muestran el U menor. Aquí el signo de `2 × U(A) / (nA × nB) − 1` indica la dirección del efecto. Los valores positivos indican puntuaciones mayores en A. Elige una hipótesis unilateral antes de examinar los resultados.

## Cómo se calculan los valores p

Con hasta 40 observaciones en total, la calculadora combina los rangos, asigna rangos medios a los empates y cuenta todas las asignaciones posibles a grupos de los tamaños originales. El valor p bilateral es el doble de la menor probabilidad de cola inclusiva, con un máximo de 1. Otros programas pueden tratar los empates de forma distinta.

Para muestras mayores usa una aproximación normal con ajuste por empates y corrección de continuidad de 0,5. Ten cautela si un grupo es pequeño o muchas observaciones comparten rango. Si todas las observaciones son iguales, los rangos no varían.

Para comparar medias independientes, consulta la [prueba t para dos muestras](../two-sample-t-test-calculator/). Para mediciones repetidas en las mismas personas, considera la [prueba t pareada](../paired-t-test-calculator/) si las diferencias son aproximadamente normales, o la prueba de rangos con signo de Wilcoxon si son simétricas.

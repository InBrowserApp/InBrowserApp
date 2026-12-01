## Cómo ajustar una recta a pares de datos

Pega dos columnas de una hoja de cálculo en **Datos X e Y**, primero X y luego Y. Usa un par por línea. Puedes separar los dos valores con una tabulación, un espacio o un punto y coma. Omite los encabezados. X es la variable predictora e Y es la variable de respuesta.

El ejemplo usa los pares `(1, 3)`, `(2, 5)`, `(3, 7)` y `(4, 8)`. La recta de mínimos cuadrados es `ŷ = 1,7x + 1,5`. La pendiente de `1,7` indica que el valor ajustado de Y aumenta 1,7 unidades por cada unidad de X. La ordenada en el origen de `1,5` es el valor ajustado cuando `X = 0`.

## Cómo interpretar el ajuste y el diagrama de dispersión

El método de mínimos cuadrados ordinarios elige la recta que minimiza la suma de los cuadrados de los residuos verticales. Cada residuo es el valor observado de Y menos su valor ajustado. El diagrama de dispersión muestra las observaciones y la recta ajustada en el intervalo de X observado. Compáralos para ver cuánto se aproximan los puntos a una recta.

R² es la proporción de la variación observada de Y que explica la recta ajustada con un término constante. En el ejemplo, R² vale aproximadamente `0,98`. Si todos los valores de Y son iguales, la recta ajustada es horizontal y R² queda indefinido. Si todos los valores de X son iguales, no existe una única recta de regresión de esta forma.

## Cómo predecir un valor de Y

Introduce un **Valor de X** para evaluar la recta ajustada. Con `X = 4`, el ejemplo da un valor predicho de Y de `8,3`. El valor observado es `8`, por lo que su residuo es `−0,3`. Una predicción fuera del intervalo observado de X es una extrapolación y puede ser menos fiable.

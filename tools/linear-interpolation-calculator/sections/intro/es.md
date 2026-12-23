## Cómo interpolar entre dos puntos

Introduce dos pares de números o pega dos columnas de una hoja de cálculo sin encabezados. Pon X primero e Y después. Introduce el valor de X que necesitas. La calculadora ordena los puntos por X para el cálculo y usa los dos vecinos que rodean el objetivo.

Por ejemplo, un sensor marca 24 a los 10 segundos y 42 a los 20 segundos. A los 15 segundos, a mitad entre las lecturas, la estimación es 33. Cada intervalo puede tener una pendiente diferente.

## Fórmula de interpolación lineal

`y = y₁ + (x − x₁) × (y₂ − y₁) / (x₂ − x₁)`

La fracción `(x − x₁) / (x₂ − x₁)` indica cuánto has avanzado en el intervalo. Multiplícala por el cambio en Y y suma la Y inicial. Cada X debe ser única. Si X coincide con una fila, la calculadora devuelve su Y directamente.

## Cuándo usar la extrapolación

Fuera de la tabla, la calculadora prolonga el primer o el último segmento. Trata el resultado como una estimación. Un sensor puede alcanzar su límite o una tendencia puede cambiar fuera del intervalo medido.

Para la tasa de cambio entre dos puntos, usa la [calculadora de pendiente](/es/tools/slope-calculator/). Para ajustar una sola línea de tendencia a mediciones con ruido, usa [regresión lineal](/es/tools/linear-regression-calculator/).

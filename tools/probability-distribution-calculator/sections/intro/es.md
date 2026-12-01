## Cómo elegir una distribución de probabilidad

Usa la **distribución normal** para una variable continua que se pueda modelar con una curva en forma de campana. La media `μ` sitúa el centro y la desviación estándar `σ` determina la dispersión. En la distribución normal estándar, `μ = 0` y `σ = 1`.

Usa la **distribución binomial** para contar los éxitos en `n` ensayos independientes con la misma probabilidad de éxito `p`. Usa la **distribución de Poisson** para contar sucesos en un intervalo de tiempo o espacio cuando ocurren de forma independiente y con una tasa media constante. Su parámetro `λ` es el número esperado de sucesos en ese intervalo.

## Cómo introducir el suceso y sus límites

Elige **Como máximo** para obtener `P(X ≤ x)`, **Como mínimo** para obtener `P(X ≥ x)` o **Entre** para obtener `P(a ≤ X ≤ b)`. Introduce límites enteros para las distribuciones binomial y de Poisson. Se incluyen los extremos, de modo que entre 2 y 4 abarca 2, 3 y 4. **Exactamente** calcula la probabilidad de un único recuento.

En la distribución normal, los límites pueden ser decimales. Como es una distribución continua, la probabilidad en un punto aislado es cero e incluir un extremo no cambia la probabilidad. El resultado se muestra como una probabilidad entre 0 y 1 y como porcentaje.

## Ejemplos resueltos

- **Normal.** Con `μ = 0` y `σ = 1`, la probabilidad entre `−1` y `1` es aproximadamente `0,68268949`, o `68,268949 %`.
- **Binomial.** Con `n = 10` y `p = 0,5`, la probabilidad de obtener exactamente `5` éxitos es `0,24609375`, o `24,609375 %`.
- **Poisson.** Con `λ = 3`, la probabilidad de que ocurran como máximo `2` sucesos es aproximadamente `0,42319008`, o `42,319008 %`.

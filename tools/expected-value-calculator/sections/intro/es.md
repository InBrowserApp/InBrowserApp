## Cómo calcular el valor esperado de una distribución de probabilidad

Escribe cada resultado posible y su probabilidad en una línea. Puedes pegar dos columnas de una hoja de cálculo sin encabezados ni separadores de miles. Usa el signo menos para las pérdidas. La probabilidad `1/4` también se puede escribir como `0,25` o `25%`. Si usas un porcentaje, incluye el signo %.

La esperanza matemática o valor esperado **E(X) = Σ x · P(x)** es la media a largo plazo. Multiplica cada resultado por su probabilidad y suma los aportes. La media no tiene por qué coincidir con ninguno de los resultados posibles de un solo ensayo.

## Ejemplo con una probabilidad desconocida

Un puesto de mercado pierde 20 en un día de pocas ventas, gana 10 en un día normal y gana 60 en un día de muchas ventas. Introduce estas tres líneas y usa `?` para la probabilidad de un día de muchas ventas.

```text
-20 25%
10 1/2
60 ?
```

Las probabilidades conocidas suman 0,75. La probabilidad que falta es **0,25**, así que los aportes son −5, 5 y 15. La ganancia diaria esperada es **15**, aunque el puesto nunca gane exactamente 15 en un solo día.

## ¿Qué indican la varianza y la desviación estándar?

La varianza es la media de los cuadrados de las diferencias respecto a E(X), ponderada por las probabilidades. En el ejemplo, **Var(X) = 825**. Su raíz cuadrada, la desviación estándar, es aproximadamente **28,72** y se expresa en las mismas unidades que la ganancia. Dos alternativas con el mismo valor esperado pueden tener dispersiones muy distintas.

La calculadora comprueba la suma con fracciones exactas antes de redondear los resultados que muestra. Para tres resultados equiprobables, escribe `1/3` tres veces. Si escribes `0,333` tres veces, la suma es solo 0,999. Si tienes pesos relativos o frecuencias, usa la [calculadora de media ponderada](../weighted-average-calculator/). Para una distribución normal, binomial o de Poisson, consulta la [calculadora de distribuciones de probabilidad](../probability-distribution-calculator/).

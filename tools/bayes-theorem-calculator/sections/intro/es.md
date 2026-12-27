## ¿Qué probabilidad hay de un defecto real tras una alerta?

Supongamos que el 1 % de las piezas son defectuosas. Un escáner marca el 90 % de las defectuosas y el 5 % de las buenas. Entre 10.000 piezas se esperan 90 alertas verdaderas de las 100 defectuosas y 495 alertas falsas de las 9.900 buenas. Solo 90 de las 585 piezas marcadas son defectuosas, aproximadamente el 15,38 %. Una tasa pequeña de falsos positivos importa cuando las piezas buenas son mucho más frecuentes.

## Introduce las tres probabilidades

Usa la tasa base de la población examinada como probabilidad previa. La tasa de verdaderos positivos también se llama sensibilidad. Si conoces la especificidad, réstala del 100 % para obtener la tasa de falsos positivos. Por ejemplo, una especificidad del 95 % implica un 5 % de falsos positivos entre las piezas buenas.

## Teorema de Bayes

Sea `A` un defecto y `B` una alerta. La probabilidad de una alerta es `P(B) = P(A) × P(B|A) + (1 − P(A)) × P(B|¬A)`. Divide la probabilidad conjunta de defecto y alerta entre ese total para obtener la probabilidad posterior, `P(A|B) = P(A) × P(B|A) / P(B)`.

Si una alerta es imposible, la probabilidad posterior no está definida. Los recuentos esperados pueden ser fraccionarios. Para estimar la probabilidad de un número dado de alertas en comprobaciones independientes con la misma probabilidad de alerta, usa la opción binomial de la [calculadora de distribuciones de probabilidad](../probability-distribution-calculator/).

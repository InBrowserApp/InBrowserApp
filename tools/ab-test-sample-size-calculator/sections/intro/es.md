## ¿Cuántos visitantes necesita una prueba A/B?

Usa una tasa de conversión reciente para A. Para B, introduce la tasa que representa el cambio más pequeño que merece la pena detectar. Si se registra el 10 % de los visitantes y un aumento relativo del 20 % justificaría el lanzamiento, introduce 10 y 12. El efecto mínimo detectable (MDE) es de **2 puntos porcentuales**. También puedes usar un objetivo menor.

Con una significación del 5 % y una potencia del 80 %, este ejemplo necesita unos **3.841 visitantes por variante**, es decir, 7.682 en total. Con 1.000 visitantes nuevos aptos al día entre ambas variantes, prevé al menos 8 días de incorporación. Cuenta cada visitante una sola vez. Deja vacío el tráfico diario si solo necesitas el tamaño de la muestra.

## Qué significan la potencia y la significación

Con una potencia del 80 %, unas 80 de cada 100 pruebas comparables detectarían una diferencia si las tasas reales coincidieran con los dos valores introducidos. Un nivel de significación del 5 % implica unos 5 falsos positivos en 100 pruebas cuando las tasas son iguales. Aumentar la potencia, reducir el nivel de significación o buscar un cambio menor requiere más tráfico.

La estimación supone un resultado binario por visitante independiente, asignación aleatoria en proporciones iguales y un tamaño de muestra fijo. Da tiempo a los visitantes para convertir después de incorporarse y considera los patrones semanales de tráfico. Revisar los resultados repetidamente y detenerse ante el primer valor p pequeño aumenta la tasa de falsos positivos. Tras recoger las observaciones previstas, usa la [calculadora de significación de pruebas A/B](../ab-test-significance-calculator/).

## Fórmula del tamaño de muestra para dos proporciones

Sean `a` y `b` las dos tasas expresadas como proporciones y `m = (a + b) / 2`. Para cada variante, redondea la siguiente expresión al número entero de visitantes superior.

`n = ((z₁ √(2m(1−m)) + z₂ √(a(1−a) + b(1−b))) / (b−a))²`

Los cuantiles de la normal estándar se toman en `1 − α/2` para z₁ y en la potencia deseada para z₂. Esta aproximación normal bilateral no usa corrección de continuidad. Si se esperan menos de 10 conversiones o no conversiones en algún grupo, no se muestra la estimación. Para la precisión de una sola proporción de encuesta, usa la [calculadora de tamaño de muestra para encuestas](../survey-sample-size-calculator/).

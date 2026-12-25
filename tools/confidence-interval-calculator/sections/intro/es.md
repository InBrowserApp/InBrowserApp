## Cómo calcular un intervalo de confianza para una media

Para mediciones independientes con desviación estándar poblacional desconocida, introduce el tamaño de la muestra, la media y la desviación estándar **muestral** (calculada con `n − 1`). Si tienes los valores individuales, usa primero la [calculadora de desviación estándar](../standard-deviation-percentile-calculator/).

Supongamos que 25 entregas tardaron una media de 40 minutos con desviación estándar muestral de 5 minutos. El error estándar es `5 / √25 = 1` minuto. Con 95% de confianza y 24 grados de libertad, el valor crítico t es aproximadamente 2,064. Al sumar y restar el margen de error se obtiene **37,94 a 42,06 minutos** para la media poblacional. Las entregas individuales pueden tardar mucho más. Para muestras pequeñas, el método t supone una población aproximadamente normal. Una fuerte asimetría o valores atípicos pueden distorsionar el resultado.

## Estimar una proporción a partir de recuentos

Si 60 de 100 encuestados respondieron sí, introduce 100 y 60. La proporción observada es 60% y el intervalo de puntuación de Wilson al 95% es aproximadamente **50,20% a 69,06%**. Usa observaciones independientes con dos resultados posibles y una probabilidad común de éxito.

Los límites de Wilson permanecen entre 0% y 100% incluso con recuentos pequeños. Con cero éxitos en 10 ensayos, el límite superior al 95% sigue siendo aproximadamente 27,75%. Un intervalo simétrico simple basado en la proporción observada tendría amplitud cero.

## ¿Qué significa un 95% de confianza?

En muchas muestras aleatorias comparables, aproximadamente el 95% de los intervalos calculados así contendrían el valor poblacional verdadero bajo los supuestos del modelo. La cobertura real puede variar, especialmente con recuentos discretos. El porcentaje describe el procedimiento. No indica qué fracción de las observaciones cae dentro del intervalo.

Aumentar la confianza ensancha el intervalo con los mismos datos. Las muestras mayores suelen estrecharlo, pero no corrigen el sesgo de selección. Para planificar una encuesta con un margen de error deseado, usa la [calculadora de tamaño de muestra](../survey-sample-size-calculator/).

## Comparar una media muestral con un objetivo

La prueba t para una muestra evalúa si la media de una población difiere de un valor dado cuando se desconoce la desviación estándar poblacional. Pega las observaciones o introduce el tamaño, la media y la desviación estándar de la muestra. Usa la desviación estándar calculada con `n − 1` en el denominador de la varianza. Todos los cálculos se realizan en tu navegador.

Un equipo de reparto quiere comprobar un objetivo de 30 minutos. Ocho tiempos de entrega en minutos son `29 30 31 32 32 33 34 35`. Su media es 32 y su desviación estándar muestral es 2. La diferencia es de **2 minutos**. Con 7 grados de libertad, el estadístico t es aproximadamente 2,828 y el valor p bilateral aproximadamente 0,0255. El intervalo de confianza bilateral del 95 % para la media poblacional va aproximadamente de 30,33 a 33,67 minutos.

## ¿Una o dos colas?

Elige la alternativa antes de examinar los datos. Usa la prueba bilateral si importa una diferencia en cualquier dirección. Si la pregunta original es si la media supera 30 minutos, el valor p de la cola superior es aproximadamente 0,0127. Para una media inferior a 30 es aproximadamente 0,9873. Cambiar la alternativa modifica el valor p. El intervalo mostrado siempre es bilateral.

El error estándar es `s / √n`. Divide la media muestral menos el objetivo entre este error estándar para obtener t. Bajo la hipótesis nula y los supuestos de la prueba, el valor p mide la frecuencia de un estadístico al menos tan extremo en la dirección elegida. Un valor p alto no demuestra igualdad.

## Cuándo usar otra prueba

Las observaciones deben ser independientes. Con muestras pequeñas, comprueba si hay una asimetría pronunciada y valores atípicos y usa la prueba solo si la población es aproximadamente normal. Para dos grupos independientes, usa la [prueba t de Welch](../two-sample-t-test-calculator/). Para dos mediciones en las mismas unidades, usa la [prueba t pareada](../paired-t-test-calculator/). Para estimar una media sin contrastar un objetivo, usa la [calculadora de intervalos de confianza](../confidence-interval-calculator/).

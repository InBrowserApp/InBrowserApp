## Cuándo usar una prueba t de dos muestras

Usa la prueba t de Welch para comparar las medias de dos grupos independientes, incluso si sus tamaños o varianzas difieren. Por ejemplo, compara las puntuaciones de dos grupos de estudiantes. Si los mismos estudiantes realizaron ambas pruebas, usa una prueba pareada. Las observaciones también deben ser independientes dentro de cada grupo. Con muestras pequeñas, busca distribuciones aproximadamente normales sin valores atípicos extremos.

Introduce el tamaño, la media y la **desviación estándar muestral** de cada grupo (usando `n − 1`). Si tienes las puntuaciones individuales, calcula estos resúmenes por separado con la [calculadora de desviación estándar](../standard-deviation-percentile-calculator/). Ambas desviaciones muestrales deben ser positivas aquí.

## Interpretar el valor p y el intervalo de confianza

Supongamos que 30 estudiantes del grupo A obtuvieron una media de 85 puntos con desviación estándar de 10. En B, 25 estudiantes obtuvieron una media de 79 con desviación estándar de 12. La diferencia observada es **6 puntos**. El intervalo de confianza del 95% para la diferencia de medias poblacionales va de aproximadamente −0,07 a 12,07 puntos.

El error estándar es `SE = √(10²/30 + 12²/25)`. Dividir 6 entre este error da `t ≈ 1,99`. La fórmula de Welch da aproximadamente 46,83 grados de libertad. Si las medias poblacionales son iguales y se cumplen los supuestos, la probabilidad de observar un estadístico t al menos tan extremo en cualquiera de las dos direcciones es de alrededor del **5,25%**.

Con un nivel de significación del 5%, este resultado no alcanza para rechazar la igualdad de medias. El intervalo incluye cero y también permite una ventaja considerable para A. La prueba no establece equivalencia. Para estimar una sola media poblacional, usa la [calculadora de intervalos de confianza](../confidence-interval-calculator/).

## ¿Cómo interpreto un gráfico de Bland–Altman?

Mide la misma magnitud con dos métodos y en las mismas unidades. Pega un par por línea, con el valor del método A primero. Los pares deben ser independientes entre sí. El eje horizontal muestra la media de cada par y el vertical, la diferencia con su signo. Un valor positivo de `A − B` indica que A da una lectura mayor.

El primer par del ejemplo contiene 21 y 20. El punto se sitúa en una media de 20,5 y una diferencia de 1. Al cambiar a `B − A`, la diferencia pasa a −1 y la media permanece igual. El CSV conserva los números de línea originales para localizar las mediciones de cada punto.

## ¿Cómo se calculan los límites de concordancia del 95 %?

El sesgo es la media de las diferencias. Calcula su desviación estándar muestral (DE) usando `n − 1` en el denominador de la varianza. Para obtener el límite inferior, resta al sesgo 1,96 veces esa desviación estándar. Para el límite superior, suma la misma cantidad al sesgo.

En los diez pares del ejemplo, el sesgo es 1 y la desviación estándar es 2. Los límites son −2,92 y 4,92. La diferencia del último par es 6 y supera el límite superior. Revisa las lecturas originales y cómo se obtuvieron antes de decidir si excluyes un par.

## ¿Se pueden usar los dos métodos indistintamente?

Incluso con una correlación alta, las lecturas pueden diferir en una cantidad fija. Antes de mirar el gráfico, decide qué diferencias son aceptables para tu aplicación. Compara ambos límites con ese margen de tolerancia. Un sesgo pequeño puede ocultar grandes diferencias individuales.

Si las diferencias siguen una distribución aproximadamente normal y su media y dispersión se mantienen estables en todo el rango de medición, los límites estiman el intervalo donde se situaría alrededor del 95 % de las diferencias individuales. El intervalo de confianza del sesgo, en cambio, describe la incertidumbre de la media estimada. Las muestras pequeñas pueden dar estimaciones imprecisas. Conviene investigar cualquier tendencia o nube de puntos que se abra en abanico. Las mediciones repetidas sobre un mismo objeto requieren un análisis que tenga en cuenta su dependencia.

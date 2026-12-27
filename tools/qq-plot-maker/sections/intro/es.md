## ¿Cómo interpreto un gráfico Q-Q normal?

Pega una columna de mediciones o residuos de un modelo en la muestra A. El eje vertical muestra las observaciones ordenadas y el horizontal, los cuantiles correspondientes de la distribución normal estándar. Si los puntos quedan cerca de una recta, la forma de la distribución es, en general, compatible con la normalidad.

En el ejemplo, la mediana 6 se empareja con el cuantil teórico 0. La observación más alta, 15, queda por encima de la recta de referencia. Es mayor de lo que sugiere la dispersión de la zona central. Comprueba el registro original y busca patrones en los puntos cercanos antes de considerar atípica una observación. Un gráfico Q-Q por sí solo no demuestra la normalidad.

## ¿Cómo se calculan los cuantiles de la normal y la recta de referencia?

Para el rango i entre n valores ordenados, la probabilidad asignada es `(i − a) / (n + 1 − 2a)`. Al igual que en la función `ppoints` de R, a vale 3/8 si hay hasta 10 observaciones y 1/2 si hay más. La inversa de la función de distribución de la normal estándar convierte cada probabilidad en una coordenada horizontal. Otras convenciones pueden variar ligeramente la posición de los puntos en las colas.

La recta pasa por los puntos que emparejan el primer y el tercer cuartil teóricos con los de la muestra. En el ejemplo, los cuartiles muestrales son 4 y 8. Se calculan por interpolación lineal entre posiciones consecutivas. Los valores repetidos se conservan y pueden formar escalones horizontales. Si ambos cuartiles coinciden, la recta se oculta.

## ¿Cómo comparo dos muestras de distinto tamaño?

Usa la misma unidad en ambas muestras. A se representa en el eje horizontal y B en el vertical. Las listas se ordenan por separado. Si tienen la misma longitud, se emparejan los dos mínimos, luego los dos valores siguientes y así sucesivamente. Si difieren, la lista más corta determina el número de pares. En la más larga se interpola linealmente entre posiciones consecutivas, desde el mínimo al 0 % hasta el máximo al 100 %.

En el ejemplo, el segundo de los seis pares corresponde al 20 %. A da 3,6 y B da 4. El punto queda por encima de `y = x` porque B es mayor en esa posición. Un desplazamiento casi paralelo sugiere una diferencia de localización y un cambio de pendiente sugiere una diferencia de dispersión. El CSV incluye todos los pares, aunque se superpongan varios puntos.

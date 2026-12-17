## Cómo crear un diagrama de caja y bigotes

Pega una columna de una hoja de cálculo o escribe números separados por espacios, punto y coma o saltos de línea. Usa la coma decimal y omite los separadores de miles. El gráfico se actualiza al editar los datos. Descarga el SVG para cambiar su tamaño sin perder nitidez o copia las estadísticas para un informe.

Prueba con `1 2 3 4 5 6 7 8 20`. El mínimo es 1, el primer cuartil es 3, la mediana es 5, el tercer cuartil es 7 y el máximo es 20. Estos valores forman el resumen de cinco números.

## Cómo interpretar la caja, los bigotes y los valores atípicos

La caja abarca el 50 % central de los datos ordenados, de Q1 a Q3. Su anchura es el rango intercuartílico, `IQR = Q3 − Q1`. La mediana divide la muestra ordenada en dos mitades. Si Q1 y Q3 coinciden, la caja se reduce a una línea.

Los bigotes llegan hasta el menor y el mayor de los valores observados que están entre los límites `Q1 − 1.5 × IQR` y `Q3 + 1.5 × IQR`, ambos incluidos. En el ejemplo, el rango intercuartílico es 4 y los límites son −3 y 13. Los bigotes llegan a 1 y 8. El 20 es un valor atípico y sigue siendo el máximo.

Si un valor atípico se repite, se dibuja un solo círculo y se cuenta cada aparición. Un dato atípico puede ser correcto. Comprueba la fuente antes de descartarlo.

## Por qué pueden variar los cuartiles

La herramienta ordena los datos y aplica interpolación lineal en la posición `(n − 1) × p`, contando desde cero. El valor de `p` es 0,25, 0,5 o 0,75. Para `1 2 3 4`, Q1 es 1,75. Este método coincide con QUARTILE.INC de Excel. Calcular las medianas de las mitades inferior y superior puede dar resultados distintos, sobre todo en muestras pequeñas.
